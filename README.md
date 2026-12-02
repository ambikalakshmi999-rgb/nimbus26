# Nimbus26

Nimbus26 (ALK26) is a small HTTP monitoring console. Select an endpoint to see its latest status, the healthy share of recorded checks and the recent check timeline. The monitoring-host view records memory, load and uptime for the machine running Nimbus26.

![Endpoint health and response history with sample data](docs/workflow.png)

## Configure an endpoint check

Run with Node 24+. Copy `.env.example` to `.env` and set `CHECK_TARGETS` to a JSON alias map, for example `{"local":"http://127.0.0.1:3000/"}`. Use only endpoints you operate. Provision an administrator by setting a temporary 12+ character `APP_PASSWORD` and running `node --env-file-if-exists=.env server.mjs user workspace-admin admin`. Clear the password variable and run `npm start`.

Sign in at http://127.0.0.1:3000 and check the alias `local` from Workspace. For repeated checks, set `CHECK_INTERVAL_SECONDS` (60–86,400) and `MONITOR_ACCOUNT` to an existing administrator.

Checks use HTTP GET with a bounded timeout and leave redirects unfollowed. The healthy share describes observed requests, and gaps between observations remain unknown. Host readings are local snapshots. `npm test` exercises the check and authorization paths.
