const grid = [
    "ITLISASPMAM",
    "ACQUARTERDC",
    "TWENTYFIVEX",
    "HALFBTENFTO",
    "PASTERNNINE",
    "ONESIXTHREE",
    "FOURFIVETWO",
    "EIGHTELEVEN",
    "SEVENTWELVE",
    "TENSEOCLOCK"
  ];

  const wordPositions = {
    IT: [[0,0],[0,1]],
    IS: [[0,3],[0,4]],
    A: [[0,5]],
    AM: [[0,9],[0,10]],
    PM: [[0,7],[0,8]],
    QUARTER: [[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],[1,8]],
    TWENTY: [[2,0],[2,1],[2,2],[2,3],[2,4],[2,5]],
    FIVE_MIN: [[2,6],[2,7],[2,8],[2,9]],
    HALF: [[3,0],[3,1],[3,2],[3,3]],
    TEN_MIN: [[3,5],[3,6],[3,7]],
    TO: [[3,9],[3,10]],
    PAST: [[4,0],[4,1],[4,2],[4,3]],
    ONE: [[5,0],[5,1],[5,2]],
    TWO: [[6,8],[6,9],[6,10]],
    THREE: [[5,6],[5,7],[5,8],[5,9],[5,10]],
    FOUR: [[6,0],[6,1],[6,2],[6,3]],
    FIVE_HOUR: [[6,4],[6,5],[6,6],[6,7]],
    SIX: [[5,3],[5,4],[5,5]],
    SEVEN: [[8,0],[8,1],[8,2],[8,3],[8,4]],
    EIGHT: [[7,0],[7,1],[7,2],[7,3],[7,4]],
    NINE: [[4,7],[4,8],[4,9],[4,10]],
    TEN: [[9,0],[9,1],[9,2]],
    ELEVEN: [[7,5],[7,6],[7,7],[7,8],[7,9],[7,10]],
    TWELVE: [[8,5],[8,6],[8,7],[8,8],[8,9],[8,10]],
    "O'CLOCK": [[9,5],[9,6],[9,7],[9,8],[9,9],[9,10]]
  };

  const hourWords = {
    1: "ONE", 2: "TWO", 3: "THREE", 4: "FOUR", 5: "FIVE_HOUR",
    6: "SIX", 7: "SEVEN", 8: "EIGHT", 9: "NINE", 10: "TEN",
    11: "ELEVEN", 12: "TWELVE"
  };

  const minuteWords = [
    [],
    ["FIVE_MIN", "PAST"],
    ["TEN_MIN", "PAST"],
    ["A", "QUARTER", "PAST"],
    ["TWENTY", "PAST"],
    ["TWENTY", "FIVE_MIN", "PAST"],
    ["HALF", "PAST"],
    ["TWENTY", "FIVE_MIN", "TO"],
    ["TWENTY", "TO"],
    ["A", "QUARTER", "TO"],
    ["TEN_MIN", "TO"],
    ["FIVE_MIN", "TO"]
  ];

  const grids = [
 ['現在時間是凌晨','早上上午中午下','午晚上十一二兩','三四五六七八九','點半五分十五分','二十五分三十五','四十五五十五分'],
 ['现在时间是凌晨','早上上午中午下','午晚上十一二两','三四五六七八九','点半五分十五分','二十五分三十五','四十五五十五分']
];
// One-based cell numbers in reading order. Shared by both Chinese scripts.
const periods = [[6,7],[8,9],[10,11],[12,13],[14,15],[16,17]];
const hours = [[18,20],[19],[21],[22],[23],[24],[25],[26],[27],[28],[18],[18,19]];
const minutes = [[],[31,32],[33,35],[33,34,35],[36,37,39],[36,37,38,39],[30],[40,41,42,49],[43,44,49],[43,44,45,49],[46,47,49],[46,47,48,49]];
