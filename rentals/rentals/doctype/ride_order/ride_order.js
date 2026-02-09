// Copyright (c) 2026, bnh and contributors
// For license information, please see license.txt

// frappe.ui.form.on("Ride Order", {
// 	refresh(frm) {

// 	},
// });

frappe.ui.form.on("Ride Order", {
    onload(frm) {
        console.log("running load");
    },
    setup(frm) {
        console.log("setup......");
    },
    refresh(frm) {
        console.log("refreshing...");
        if (frm.add_custom_button !== "Accepted") {
            frm.add_custom_button("Accept", () => {
                frm.set_value("status", "Accepted");
                frm.save();
            }, "Actions")
            frm.add_custom_button("Reject", () => {
                frm.set_value("status", "Rejected");
                frm.save();
            }, "Actions")

        }
    }
});