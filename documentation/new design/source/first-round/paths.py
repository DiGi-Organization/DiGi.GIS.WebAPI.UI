"""Where the generator writes; paths are relative to this folder, so run the scripts from here."""
import sys
sys.path.insert(0, '../data')
SAMPLES = '../../samples/'
FOLDER = {'a': 'civic-navy-teal', 'b': 'workspace', 'c': 'map-sheet'}


def folder(name):
    """The samples folder a page or a picture belongs to, by its first letter."""
    return SAMPLES + FOLDER.get(name[0].lower(), FOLDER['a'])
