ARG NODE_IMAGE=node:24.21.0-alpine3.23@sha256:9ec4a2e289874ed0d722e1772ec2de45d2801541db8612f3638b26f128c69ac2
# CI can pass an npm mirror here; elsewhere pnpm uses the npm registry.
ARG pnpm_config_registry=https://registry.npmjs.org/

# pnpm's standalone binary for Alpine on x86-64, matching package.json's packageManager.
FROM ${NODE_IMAGE} AS pnpm
ARG pnpm_config_registry
ADD --checksum=sha256:a62664a5b69b3eabedf1d8971eb5e54818cfe04550f26dcc6ac6b563530cdc1d \
    ${pnpm_config_registry}@pnpm/exe.linux-x64-musl/-/exe.linux-x64-musl-12.18.0.tgz /tmp/pnpm.tgz
RUN tar -xzf /tmp/pnpm.tgz -C /usr/local/bin --strip-components=1 package/pnpm \
    && rm /tmp/pnpm.tgz && pnpm --version

FROM pnpm AS dependencies
ARG pnpm_config_registry
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN HUSKY=0 pnpm install --frozen-lockfile

FROM dependencies AS build
ARG BASE_URL=https://pezhmangh.ir
ENV NEXT_TELEMETRY_DISABLED=1
ENV BASE_URL=${BASE_URL}
COPY . .
RUN pnpm run build

FROM ${NODE_IMAGE} AS runtime
WORKDIR /app
ARG BASE_URL=https://pezhmangh.ir
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 HOSTNAME=0.0.0.0 PORT=3000 BASE_URL=${BASE_URL}
# Matches project-crm: this base predates CVE-2026-85091 and CVE-2026-4738 (zlib 1.4),
# CVE-2026-107891 (musl), and CVE-2026-88822/88823/95691/95692/107496 (OpenSSL 3.5.9-r1).
# Remove these minimums once the base digest ships the fixes.
RUN apk add --no-cache "zlib>=1.4-r0" "musl>=1.2.5-r24" "musl-utils>=1.2.5-r24" "libssl3>=3.5.9-r1" "libcrypto3>=3.5.9-r1" \
    && rm -rf /usr/local/lib/node_modules/npm /opt/yarn* \
    && rm -f /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/yarn /usr/local/bin/yarnpkg
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "server.js"]
