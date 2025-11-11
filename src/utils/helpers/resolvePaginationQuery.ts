export function resolverPaginationQuery(reqQuery: any) {
  const page = reqQuery.page ? Number(reqQuery.page) : 1;
  const limit = reqQuery.limit ? Number(reqQuery.limit) : 10;

  return { page, limit };
}
