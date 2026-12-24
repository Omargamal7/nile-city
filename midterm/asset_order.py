import json
from packs import P

def ordered(files, group):
    original = json.loads((P/'asset_order.json').read_text())[group] if (P/'asset_order.json').exists() else []
    rank = {name: i for i, name in enumerate(original)}
    return sorted(files, key=lambda p: (rank.get(p.name, len(rank)), p.name))
