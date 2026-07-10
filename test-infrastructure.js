const fs = require("fs");
const path = require("path");

let failures = 0;

function assert(condition, message) {
  if (!condition) {
    console.error(`FAIL: ${message}`);
    failures++;
  } else {
    console.log(`PASS: ${message}`);
  }
}

const environments = ["prod", "sandbox"];
const requiredFiles = ["monitors.tf", "provider.tf", "remote_state.tf"];

for (const env of environments) {
  const dir = path.join(__dirname, "infrastructure", env);

  for (const file of requiredFiles) {
    const filePath = path.join(dir, file);
    assert(fs.existsSync(filePath), `${env}/${file} exists`);
  }

  const provider = fs.readFileSync(path.join(dir, "provider.tf"), "utf8");
  assert(
    provider.includes('"DataDog/datadog"'),
    `${env}/provider.tf includes DataDog/datadog source`
  );
  assert(
    provider.includes('"3.74.0"'),
    `${env}/provider.tf pins datadog provider to 3.74.0`
  );
  assert(
    provider.includes("required_providers"),
    `${env}/provider.tf has required_providers block`
  );

  const monitors = fs.readFileSync(path.join(dir, "monitors.tf"), "utf8");
  assert(
    monitors.includes('"app.terraform.io/spotify/telemetry/datadog"'),
    `${env}/monitors.tf includes telemetry module source`
  );
  assert(
    monitors.includes('"0.43.0"'),
    `${env}/monitors.tf pins telemetry module to 0.43.0`
  );
  assert(
    monitors.includes(`"${env}"`),
    `${env}/monitors.tf sets environment to ${env}`
  );

  const remoteState = fs.readFileSync(
    path.join(dir, "remote_state.tf"),
    "utf8"
  );
  assert(
    remoteState.includes("tfe_outputs"),
    `${env}/remote_state.tf defines tfe_outputs data source`
  );
  assert(
    remoteState.includes("eks_shared"),
    `${env}/remote_state.tf references eks_shared outputs`
  );
  assert(
    remoteState.includes('"remote"'),
    `${env}/remote_state.tf uses remote backend`
  );
}

if (failures > 0) {
  console.error(`\n${failures} test(s) failed`);
  process.exit(1);
} else {
  console.log(`\nAll tests passed`);
}
