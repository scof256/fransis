declare module 'pg' {
  export interface QueryResult<Row = any> {
    rows: Row[];
  }

  export interface PoolConfig {
    connectionString?: string;
    ssl?: unknown;
  }

  export class Pool {
    constructor(config?: PoolConfig);
    query<Row = any>(text: string, values?: unknown[]): Promise<QueryResult<Row>>;
  }
}
