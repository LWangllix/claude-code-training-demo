# Reports
- The business day is Europe/Vilnius. Derive a date only with `vilniusDay()` from src/dates.ts.
- Never cut a date out of an ISO timestamp (`slice(0, 10)`): that is the UTC day, wrong near midnight.
- A month filter needs a test with a record at 00:30 Vilnius time on the first and on the last day of the month.
