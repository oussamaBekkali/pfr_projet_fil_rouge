const fs = require('node:fs');
const path = require('node:path');

const rapportDirectory = __dirname;
const chaptersDirectory = path.join(rapportDirectory, 'chapitres');
const outputFile = path.join(rapportDirectory, 'raport.md');
const chapterPattern = /^(\d+)-.+\.md$/i;

const chapters = fs
  .readdirSync(chaptersDirectory, { withFileTypes: true })
  .filter((entry) => entry.isFile() && chapterPattern.test(entry.name))
  .sort((left, right) => {
    const leftNumber = Number(left.name.match(chapterPattern)[1]);
    const rightNumber = Number(right.name.match(chapterPattern)[1]);
    return leftNumber - rightNumber || left.name.localeCompare(right.name);
  });

if (chapters.length === 0) {
  throw new Error(`No numbered Markdown chapters found in ${chaptersDirectory}`);
}

const mergedContent = chapters
  .map((chapter) => {
    const chapterPath = path.join(chaptersDirectory, chapter.name);
    const content = fs.readFileSync(chapterPath, 'utf8').replace(/\r\n?/g, '\n').trimEnd();

    if (!content) {
      throw new Error(`Chapter is empty: ${chapterPath}`);
    }

    return content.replaceAll('../../', '../');
  })
  .join('\n\n---\n\n');

fs.writeFileSync(outputFile, `${mergedContent}\n`, 'utf8');
console.log(`Merged ${chapters.length} chapters into ${path.relative(rapportDirectory, outputFile)}`);
