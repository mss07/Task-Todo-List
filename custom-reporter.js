import fs from 'fs';
import path from 'path';

class SimpleReporter {
  constructor(options = {}) {
    // Save to test-results/summary.txt by default
    this.outputFile = options.outputFile || 'test-results/summary.txt';
    this.results = [];
  }

  onTestEnd(test, result) {
    const title = test.title;
    // Map Playwright statuses ('passed', 'failed', 'timedOut', 'skipped') to clean passed/failed strings
    const status = result.status === 'passed' ? 'passed' : 'failed';
    this.results.push(`${title} - ${status}`);
  }

  async onEnd(result) {
    const dir = path.dirname(this.outputFile);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    // Save to file
    fs.writeFileSync(this.outputFile, this.results.join('\n') + '\n', 'utf-8');
    
    // Print confirmation in terminal
    console.log(`\n📝 Simple summary report saved to: ${this.outputFile}\n`);
  }
}

export default SimpleReporter;
