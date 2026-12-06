import "server-only";
import { prisma } from "@/lib/prisma";
import { parseInvestorCatalogSnapshot, publicItems, scopeInvestorCatalog, type InvestorCatalogItem } from "@/lib/investor-lounge";

type SnapshotRow = {
  isSingleton: boolean;
  revision: bigint;
  payload: unknown;
  rlsEnabled: boolean;
  rlsActive: boolean;
  annexCutover: boolean;
};
const uninitializedRevision = BigInt(0);

/** Read the old audience-scoped catalog for maintenance and testing. */
export async function loadInvestorCatalog(memberId: string | null): Promise<InvestorCatalogItem[]> {
  return readInvestorCatalog(items=>scopeInvestorCatalog(items,memberId));
}

/** Call only after authorizing a registered-email session. All live listings use one catalog.
 * Individually assigned external videos are not converted into shared resources. */
export async function loadClubMemberCatalog(): Promise<InvestorCatalogItem[]> {
  return readInvestorCatalog((items,cutover)=>items
    .filter(item=>!cutover||item.priceYen===null||item.priceYen<3_000_000_000)
    .map(item=>({...item,videoUrl:undefined,materials:undefined})));
}
async function readInvestorCatalog(scope:(items:InvestorCatalogItem[], annexCutover:boolean)=>InvestorCatalogItem[]): Promise<InvestorCatalogItem[]> {
  const source = process.env.INVESTOR_CATALOG_SOURCE ?? "env";
  if (source === "env") return scope(publicItems(),false);
  if (source !== "database" && source !== "database-or-env") return unavailable();

  try {
    // One statement observes one committed revision across the whole catalog.
    // LIMIT 2 detects a constraint/schema drift without accepting an arbitrary winner.
    const rows = await prisma.$queryRaw<SnapshotRow[]>`
      SELECT "singleton" AS "isSingleton", "revision", "payload",
        EXISTS(SELECT 1 FROM investor_private.premium_item WHERE main_source_id IS NOT NULL) AS "annexCutover",
        (SELECT c.relrowsecurity FROM pg_catalog.pg_class c
           WHERE c.oid = 'investor_private.catalog_snapshot'::pg_catalog.regclass) AS "rlsEnabled",
        pg_catalog.row_security_active('investor_private.catalog_snapshot'::pg_catalog.regclass) AS "rlsActive"
      FROM "investor_private"."catalog_snapshot" LIMIT 2
    `;
    const row = rows[0];
    if (rows.length !== 1 || row.isSingleton !== true || row.rlsEnabled !== true || row.rlsActive !== false) return unavailable();
    // An explicit migration sentinel is the only fallback. A missing/filtered row,
    // permission problem or a published empty [] is never mistaken for this state.
    if (row.revision === uninitializedRevision && row.payload === null && source === "database-or-env") {
      return scope(publicItems(),false);
    }
    if (typeof row.revision !== "bigint" || row.revision <= uninitializedRevision) return unavailable();
    const catalog = parseInvestorCatalogSnapshot(row.payload);
    return catalog === null ? unavailable() : scope(catalog,row.annexCutover===true);
  } catch {
    return unavailable();
  }
}

function unavailable(): [] {
  // No data, errors, connection strings or identifiers in logs or responses.
  console.error("investor_catalog_unavailable");
  return [];
}
