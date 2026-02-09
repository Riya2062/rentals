// Copyright (c) 2026, bnh and contributors
// For license information, please see license.txt

frappe.ui.form.on("Vehicle", {
    refresh(frm) {

    },
    get_summary(frm) {
        frm.get_field("summary").$wrapper.append("<h1>Summary</h1>");
    }
});
