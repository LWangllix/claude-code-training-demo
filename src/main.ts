import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { getInspection, listInspections, type Reply } from './api.ts';
import { loadInspections } from './inspections.ts';
import { summaryPage } from './reports/summary.ts';
import { findUser } from './users.ts';

const PORT = Number(process.env.PORT ?? 4100);
const BASE = `http://localhost:${PORT}`;
const ITEM = /^\/inspections\/([\w-]+)$/;

const route = (req: IncomingMessage, url: URL): Reply => {
  const user = findUser(req.headers['x-user']);
  if (!user) return { status: 401, body: { error: 'unknown user' } };
  if (url.pathname === '/inspections') return listInspections(user, url.searchParams);
  const item = ITEM.exec(url.pathname);
  return item ? getInspection(user, item[1]) : { status: 404, body: { error: 'not found' } };
};

const handle = (req: IncomingMessage, res: ServerResponse): void => {
  const url = URL.parse(req.url ?? '/', BASE);
  if (url?.pathname === '/') {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    res.end(summaryPage(loadInspections()));
    return;
  }
  const reply: Reply = url ? route(req, url) : { status: 400, body: { error: 'bad request' } };
  res.writeHead(reply.status, { 'content-type': 'application/json' });
  res.end(`${JSON.stringify(reply.body)}\n`);
};

createServer(handle).listen(PORT, '127.0.0.1', () => console.log(BASE));
