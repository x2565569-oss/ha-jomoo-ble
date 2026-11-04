"""Marker package so the repository's ``custom_components`` is importable.

The tests import ``custom_components.jomoo`` from the repository root.  Home
Assistant's own layout never ships this file, but without it the directory is
only a namespace package, and any installed package with the same name - the
Home Assistant test plugin ships one - wins over it during test collection.
"""
