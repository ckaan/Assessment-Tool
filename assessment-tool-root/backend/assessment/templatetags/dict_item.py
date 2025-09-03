# assessment/templatetags/dict_item.py
from django import template
register = template.Library()

@register.filter
def dict_item(d, key):
    return d.get(key)
