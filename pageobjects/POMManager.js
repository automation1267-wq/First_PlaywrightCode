const Module = require('node:module');
const { LoginPage } = require('./LoginPage');
const { DashboardPage } = require('./dashboardPage');

class POMManager {

    constructor(page){


       this.page=page;
        this.loginPage = new LoginPage(page);
        this.dashboardPage = new DashboardPage(page);


    }

    getLogin(){

        return this.loginPage;
    }


    getDashboard(){

        return this.dashboardPage;

    }
}

module.exports = {POMManager};