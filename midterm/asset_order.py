from pathlib import Path
import json

def ordered(files, group):
    original = json.loads(Path(__file__).with_name('asset_order.json').read_text())[group]
    rank = {name: i for i, name in enumerate(original)}
    return sorted(files, key=lambda p: (rank.get(p.name, len(rank)), p.name))
