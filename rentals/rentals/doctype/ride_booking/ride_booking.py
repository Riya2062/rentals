# Copyright (c) 2026, bnh and contributors
# For license information, please see license.txt

# import frappe
from frappe.model.document import Document


class RideBooking(Document):
	def validate(self):
		if not self.rate:
			self.rate=frappe.db.get_single_value("Rentals Settings","standard_rate")
		total_dist=0
		for item in self.item:
			total_dist+=item.distance
		self.amount=total_dist*self.rate