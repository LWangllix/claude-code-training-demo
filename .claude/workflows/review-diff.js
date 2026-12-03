export const meta = {
  name: 'review-diff',
  description: 'Review the uncommitted diff from three angles, then keep only findings a skeptic could not refute',
  whenToUse: 'Before calling a change done',
  phases: [{ title: 'Review' }, { title: 'Verify' }],
}

const FINDINGS = {
  type: 'object',
  properties: {
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          file: { type: 'string' },
          line: { type: 'number' },
          claim: { type: 'string' },
          failure: { type: 'string' },
        },
        required: ['file', 'line', 'claim', 'failure'],
      },
    },
  },
  required: ['findings'],
}

const VERDICT = {
  type: 'object',
  properties: { refuted: { type: 'boolean' }, evidence: { type: 'string' } },
  required: ['refuted', 'evidence'],
}

const LENSES = [
  { key: 'correctness', ask: 'What input or data makes this change return a wrong result? Check dates, bounds and empty values.' },
  { key: 'roles', ask: 'Can a user reach data they must not see? Check every endpoint against the rules in CLAUDE.md.' },
  { key: 'tests', ask: 'Which behaviour of this change has no test that would fail if it broke?' },
]

const reviewed = await pipeline(
  LENSES,
  (lens) => agent(
    `Run git diff and read the changed files whole. ${lens.ask} Report at most 3 findings, each with file, line, the claim and a concrete failure scenario. Only read: git diff, Read and Grep. Do not run other commands or write files.`,
    { label: `review:${lens.key}`, phase: 'Review', schema: FINDINGS },
  ),
  (review, lens) => parallel((review?.findings ?? []).map((finding) => () =>
    agent(
      `Try to refute this finding against the real code and data. Only read them with Read and Grep: do not run commands or write files. Default to refuted=true if you cannot show the failure.\n${JSON.stringify(finding)}`,
      { label: `verify:${lens.key}`, phase: 'Verify', schema: VERDICT },
    ).then((verdict) => ({ ...finding, lens: lens.key, verdict })))),
)

return reviewed.flat().filter(Boolean).filter((finding) => finding.verdict && !finding.verdict.refuted)
