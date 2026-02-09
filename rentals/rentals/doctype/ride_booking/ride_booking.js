// Copyright (c) 2026, bnh and contributors
// For license information, please see license.txt

frappe.ui.form.on("Ride Booking", {
    refresh(frm) {

    },
    rate(frm) {

    },
});
frappe.ui.form.on("Ride Booking Item", {
    refresh(frm) {


    },

    distance(frm, cdt, cdn) {
        console.log(cdn, cdt);
        console.log("child table distance changed");
    },
});