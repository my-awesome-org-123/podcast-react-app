const fs = require('fs');
const path = require('path');

const environments = ['prod', 'sandbox'];
const requiredFiles = ['monitors.tf', 'provider.tf', 'remote_state.tf'];
const errors = [];

for (const env of environments) {
  for (const file of requiredFiles) {
    const filePath = path.join(__dirname, '..', 'infrastructure', env, file);
    if (!fs.existsSync(filePath)) {
      errors.push(`Missing: infrastructure/${env}/${file}`);
    }
  }
}

if (errors.length > 0) {
  console.error('Terraform verification failed:');
  errors.forEach(e => console.error(`  - ${e}`));
  process.exit(1);
}

console.log('All required terraform files verified successfully.');
