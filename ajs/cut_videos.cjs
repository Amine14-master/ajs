const ffmpegStatic = require('ffmpeg-static');
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const dir = 'd:/transfer/ajs/ajs/public/assets/images/staf';
const files = ['++++ (3).mp4'];

for (const file of files) {
  const filePath = path.join(dir, file);
  if (!fs.existsSync(filePath)) continue;

  try {
    const out = execSync(`"${ffmpegStatic}" -i "${filePath}"`, { stdio: 'pipe' }).toString();
  } catch (e) {
    const stderr = e.stderr.toString();
    const durationMatch = stderr.match(/Duration: (\d{2}):(\d{2}):(\d{2}\.\d{2})/);
    if (durationMatch) {
      const hours = parseInt(durationMatch[1], 10);
      const minutes = parseInt(durationMatch[2], 10);
      const seconds = parseFloat(durationMatch[3]);
      const totalSeconds = hours * 3600 + minutes * 60 + seconds;
      const halfSeconds = (totalSeconds / 2).toFixed(2);
      
      console.log(`Video ${file} is ${totalSeconds}s long. Cutting to ${halfSeconds}s...`);
      
      const outPath = path.join(dir, `temp_${file}`);
      execSync(`"${ffmpegStatic}" -y -i "${filePath}" -t ${halfSeconds} -c copy "${outPath}"`);
      
      try {
        fs.renameSync(outPath, filePath);
      } catch (err) {
        console.error('Rename failed, using copy then delete fallback');
        fs.copyFileSync(outPath, filePath);
        fs.unlinkSync(outPath);
      }
      console.log(`Finished ${file}.`);
    } else {
      console.log(`Could not determine duration for ${file}`);
    }
  }
}
