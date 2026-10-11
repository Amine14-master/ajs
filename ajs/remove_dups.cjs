const fs = require('fs');
const { execSync } = require('child_process');

function processFile(filename, pathPrefix) {
  if (!fs.existsSync(filename)) {
    console.log(`File ${filename} not found.`);
    return;
  }
  
  const rawData = fs.readFileSync(filename, 'utf-8');
  let data;
  try {
    data = JSON.parse(rawData);
  } catch(e) {
    console.error(`Failed to parse ${filename}`);
    return;
  }
  
  if (!data) return;

  const seenEmails = new Set();
  const seenDenoms = new Set();
  const toDelete = [];

  // Data is likely an object where keys are the firebase pushes (e.g. -Nx...)
  for (const [key, value] of Object.entries(data)) {
    if (!value) continue;
    
    const email = value.email ? value.email.toLowerCase().trim() : null;
    const denom = value.denomination ? value.denomination.toLowerCase().trim() : null;

    let isDup = false;
    if (email) {
      if (seenEmails.has(email)) isDup = true;
      else seenEmails.add(email);
    }
    
    if (denom && !isDup) {
      if (seenDenoms.has(denom)) isDup = true;
      else seenDenoms.add(denom);
    }

    if (isDup) {
      toDelete.push(key);
    }
  }

  console.log(`Found ${toDelete.length} duplicates in ${pathPrefix}`);

  for (const key of toDelete) {
    const cmd = `firebase database:remove /${pathPrefix}/${key} --project algeria-job-sumit --force`;
    console.log(`Executing: ${cmd}`);
    try {
      execSync(cmd, { stdio: 'inherit' });
    } catch(e) {
      console.error(`Failed to delete ${key}`);
    }
  }
}

processFile('exhibitors.json', 'exhibitors');
processFile('sponsors.json', 'sponsors');
