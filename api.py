import frappe

def get_emoji():
    return "abc"

def throw_emoji(doc,event):
    frappe.throw("xse")

def  get_query_condition_for_vehicle(user):
    frappe.throw(user)
    return "name=1"