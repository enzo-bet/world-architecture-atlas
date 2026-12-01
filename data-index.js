// Kinds of buildings, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  skyscraper: { n: "Skyscrapers", count: 758, min: 10, person: 0, f: ["Architect", "Style", "City"] },
  tower: { n: "Towers", count: 42, min: 15, person: 0, f: ["Architect", "Style", "City"] },
  office: { n: "Office and apartment buildings", count: 97, min: 15, person: 0, f: ["Architect", "Style", "City"] },
  stadium: { n: "Stadiums and concert halls", count: 262, min: 25, person: 0, f: ["Architect", "City", "Home team"] },
  station: { n: "Railway stations", count: 62, min: 25, person: 0, f: ["Architect", "Style", "City"] },
  bridge: { n: "Bridges", count: 53, min: 30, person: 0, f: ["Designer", "Crosses", "City"] },
  lighthouse: { n: "Lighthouses", count: 42, min: 12, person: 0, f: ["Architect", "City"] },
  house: { n: "Famous houses, mansions and villas", count: 120, min: 12, person: 0, f: ["Architect", "Style", "City", "Owner"] },
  castle: { n: "Castles and fortresses", count: 233, min: 20, person: 0, f: ["Style", "City", "Built by"] },
  palace: { n: "Palaces and châteaux", count: 259, min: 20, person: 0, f: ["Architect", "Style", "City"] },
  monument: { n: "Monuments and landmarks", count: 228, min: 25, person: 0, f: ["Architect", "Style", "City"] },
  ancient: { n: "Ancient sites and pyramids", count: 458, min: 30, person: 0, f: ["Culture", "Period", "City"] },
  heritage: { n: "World Heritage Sites", count: 709, min: 30, person: 0, f: ["Region", "Style"] },
  cathedral: { n: "Cathedrals", count: 219, min: 15, person: 0, f: ["Architect", "Style", "City"] },
  church: { n: "Churches and basilicas", count: 105, min: 30, person: 0, f: ["Architect", "Style", "City"] },
  mosque: { n: "Mosques", count: 425, min: 15, person: 0, f: ["Architect", "Style", "City"] },
  temple: { n: "Temples", count: 241, min: 15, person: 0, f: ["Architect", "Style", "City"] },
  synagogue: { n: "Synagogues", count: 173, min: 10, person: 0, f: ["Architect", "Style", "City"] },
  monastery: { n: "Monasteries and abbeys", count: 120, min: 20, person: 0, f: ["Style", "City", "Order"] }
};
