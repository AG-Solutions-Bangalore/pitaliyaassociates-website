# AI Agent Rules

## Before adding or changing anything

1. Read `README.md` and every file in `docs/` first. `docs/doc-1.md` and `docs/doc-2.md` contain the firm research and ICAI website compliance rules.
2. Read `src/constant/company.ts` before touching any company detail.
3. Keep the site compliant with the ICAI rules in `docs/`: no client names or logos, testimonials, fees, awards/rankings, superlatives, misleading claims, or unverified information.
4. Do not invent company details or URLs. Use only what is in `src/constant/company.ts`; leave a placeholder or `null` if a detail is not confirmed.

## Company data

- `src/constant/company.ts` is the single source of truth for the firm's name, FRN, description, contact details, address, social links and services.
- Import company data from `@/constant/company`. Never hardcode firm details in components, pages or layouts.
- When company information changes, update `src/constant/company.ts` only so every page stays consistent.
- Keep the static metadata in `index.html` in sync with the constant.
