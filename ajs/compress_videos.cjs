const ffmpeg = require('fluent-ffmpeg');
const ffmpegStatic = require('ffmpeg-static');
const path = require('path');
const fs = require('fs');

ffmpeg.setFfmpegPath(ffmpegStatic);

const dir = 'd:/transfer/ajs/ajs/public/assets/images/staf';
const files = ['++++ (1).mp4', '++++ (2).mp4', '++++ (3).mp4'];

async function compressVideo(file) {
  const input = path.join(dir, file);
  if (!fs.existsSync(input)) {
    console.log(`File ${file} does not exist, skipping.`);
    return;
  }
  
  const output = path.join(dir, `compressed_${file}`);
  console.log(`Compressing ${file}...`);
  
  return new Promise((resolve, reject) => {
    ffmpeg(input)
      // Scale down to 720p height, keep aspect ratio
      .size('?x720')
      // Reduce video bitrate
      .videoBitrate('1500k')
      // Reduce audio bitrate
      .audioBitrate('128k')
      .on('end', () => {
        console.log(`${file} compressed successfully.`);
        // Remove original and rename compressed to original
        fs.unlinkSync(input);
        fs.renameSync(output, input);
        resolve();
      })
      .on('error', (err) => {
        console.error(`Error compressing ${file}:`, err);
        if (fs.existsSync(output)) {
          fs.unlinkSync(output);
        }
        reject(err);
      })
      .save(output);
  });
}

async function main() {
  for (const file of files) {
    await compressVideo(file).catch(e => console.error(e));
  }
  console.log('All videos compressed successfully!');
}

main();
