// Copyright (c) 2026, bnh and contributors
// For license information, please see license.txt
import frappe

def execute(filter = None):
columns = [
	{ "fieldname": "Make", "label": "Make", "fieldtype": "Data" },
	{ "fieldname": "total_revenue", "label": "Total Revenue", "fieldtype": "Data" }


]
frappe.query_reports["Revenue by Make"] = {
	"filters": [

	]
};
