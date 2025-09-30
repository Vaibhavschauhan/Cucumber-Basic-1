const reporter = require('multiple-cucumber-html-reporter');

reporter.generate({
    jsonDir: 'reports/html-report/',            // directory containing JSON reports
    reportPath: 'reports/html-report/html-report',  // where to save the HTML
    metadata:{
        browser: {
            name: 'chrome',
            version: '140'
        },
        device: 'Local machine',
        platform: {
            name: 'windows',
            version: '11'
        }
    },
    customData: {
        title: 'Run info',
        data: [
            {label: 'Project', value: 'Cucumber Playwright'},
            {label: 'Release', value: '1.0.0'},
            {label: 'Execution Start Time', value: new Date().toLocaleString()},
            {label: 'Executed By', value: 'Vaibhav'}
        ]
    }
});
