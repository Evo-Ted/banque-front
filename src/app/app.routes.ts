import { Routes } from "@angular/router";
import { DashboardPageComponent } from "./features/dashboard/pages/dashboard-page";

export const routes: Routes = [
    { path: "", component: DashboardPageComponent, pathMatch: "full" },
    { path: "accounts", loadComponent: () =>
        import("./features/accounts/pages/accounts-page").then((m) => m.AccountsPageComponent) },
    //{ path: "accounts/:accountId", loadComponent: () => ... },
    { path: "customers", loadComponent: () =>
        import("./features/customers/pages/customers-page").then((m) => m.CustomersPageComponent) },
    //{ path: "customers/:customerId", loadComponent: () => … },
    { path: "**", loadComponent: () =>
        import("./features/not-found/pages/not-found-page").then((m) => m.NotFoundPageComponent) },
];
