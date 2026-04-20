(async () => {
        const puppeteer = require('puppeteer');
        const browser = await puppeteer.launch({headless: 'new'});
        const page = await browser.newPage();
        await page.goto('http://127.0.0.1:5000/pivot', {waitUntil: 'networkidle0'});
        const html = await page.evaluate(() => document.querySelector('.pvtUi').outerHTML);
        const fs = require('fs');
        fs.writeFileSync('pivot_html.txt', html);
        await browser.close();
    })();