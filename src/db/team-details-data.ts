export interface TeamExtraDetails {
  nickname: string;
  headCoach: string;
  arenaCapacity: number;
  arenaOpenedYear: number;
  arenaAddress: string;
  latitude: number;
  longitude: number;
}

export const TEAM_DETAILS_BY_ABBR: Record<string, TeamExtraDetails> = {
  ATL: { nickname: 'Hawks', headCoach: 'Quin Snyder', arenaCapacity: 16888, arenaOpenedYear: 1999, arenaAddress: '1 State Farm Dr, Atlanta, GA 30303', latitude: 33.7573, longitude: -84.3963 },
  BOS: { nickname: "The C's", headCoach: 'Joe Mazzulla', arenaCapacity: 19156, arenaOpenedYear: 1995, arenaAddress: '100 Legends Way, Boston, MA 02114', latitude: 42.3662, longitude: -71.0621 },
  BKN: { nickname: 'Nets', headCoach: 'Jordi Fernández', arenaCapacity: 17732, arenaOpenedYear: 2012, arenaAddress: '620 Atlantic Ave, Brooklyn, NY 11217', latitude: 40.6826, longitude: -73.9754 },
  CHA: { nickname: 'Buzz City', headCoach: 'Charles Lee', arenaCapacity: 19077, arenaOpenedYear: 2005, arenaAddress: '333 E Trade St, Charlotte, NC 28202', latitude: 35.2251, longitude: -80.8392 },
  CHI: { nickname: 'Bulls', headCoach: 'Billy Donovan', arenaCapacity: 20917, arenaOpenedYear: 1994, arenaAddress: '1901 W Madison St, Chicago, IL 60612', latitude: 41.8807, longitude: -87.6742 },
  CLE: { nickname: 'Cavs', headCoach: 'Kenny Atkinson', arenaCapacity: 19432, arenaOpenedYear: 1994, arenaAddress: '1 Center Court, Cleveland, OH 44115', latitude: 41.4965, longitude: -81.6882 },
  DAL: { nickname: 'Mavs', headCoach: 'Jason Kidd', arenaCapacity: 19200, arenaOpenedYear: 2001, arenaAddress: '2500 Victory Ave, Dallas, TX 75219', latitude: 32.7905, longitude: -96.8103 },
  DEN: { nickname: 'Mile High', headCoach: 'Michael Malone', arenaCapacity: 19520, arenaOpenedYear: 1999, arenaAddress: '1000 Chopper Cir, Denver, CO 80204', latitude: 39.7487, longitude: -105.0077 },
  DET: { nickname: 'Motor City', headCoach: 'J.B. Bickerstaff', arenaCapacity: 20332, arenaOpenedYear: 2017, arenaAddress: '2645 Woodward Ave, Detroit, MI 48201', latitude: 42.341, longitude: -83.0553 },
  GSW: { nickname: 'Dubs', headCoach: 'Steve Kerr', arenaCapacity: 18064, arenaOpenedYear: 2019, arenaAddress: '1 Warriors Way, San Francisco, CA 94158', latitude: 37.768, longitude: -122.3877 },
  HOU: { nickname: 'Clutch City', headCoach: 'Ime Udoka', arenaCapacity: 18055, arenaOpenedYear: 2003, arenaAddress: '1510 Polk St, Houston, TX 77002', latitude: 29.7508, longitude: -95.3621 },
  IND: { nickname: 'Pacers', headCoach: 'Rick Carlisle', arenaCapacity: 17274, arenaOpenedYear: 1999, arenaAddress: '125 S Pennsylvania St, Indianapolis, IN 46204', latitude: 39.7639, longitude: -86.1555 },
  LAC: { nickname: 'Clips', headCoach: 'Tyronn Lue', arenaCapacity: 18000, arenaOpenedYear: 2024, arenaAddress: '3900 W Century Blvd, Inglewood, CA 90303', latitude: 33.9447, longitude: -118.3426 },
  LAL: { nickname: 'Purple & Gold', headCoach: 'JJ Redick', arenaCapacity: 18997, arenaOpenedYear: 1999, arenaAddress: '1111 S Figueroa St, Los Angeles, CA 90015', latitude: 34.043, longitude: -118.2673 },
  MEM: { nickname: 'Grit & Grind', headCoach: 'Taylor Jenkins', arenaCapacity: 17794, arenaOpenedYear: 2004, arenaAddress: '191 Beale St, Memphis, TN 38103', latitude: 35.1382, longitude: -90.0505 },
  MIA: { nickname: 'Heat', headCoach: 'Erik Spoelstra', arenaCapacity: 19600, arenaOpenedYear: 1999, arenaAddress: '601 Biscayne Blvd, Miami, FL 33132', latitude: 25.7814, longitude: -80.187 },
  MIL: { nickname: 'Bucks', headCoach: 'Doc Rivers', arenaCapacity: 17341, arenaOpenedYear: 2018, arenaAddress: '1111 Vel R. Phillips Ave, Milwaukee, WI 53203', latitude: 43.0451, longitude: -87.9174 },
  MIN: { nickname: 'Wolves', headCoach: 'Chris Finch', arenaCapacity: 18798, arenaOpenedYear: 1990, arenaAddress: '600 N 1st Ave, Minneapolis, MN 55403', latitude: 44.9795, longitude: -93.276 },
  NOP: { nickname: 'Pels', headCoach: 'Willie Green', arenaCapacity: 16867, arenaOpenedYear: 1999, arenaAddress: '1501 Dave Dixon Dr, New Orleans, LA 70113', latitude: 29.949, longitude: -90.0821 },
  NYK: { nickname: 'Knickerbockers', headCoach: 'Tom Thibodeau', arenaCapacity: 19812, arenaOpenedYear: 1968, arenaAddress: '4 Pennsylvania Plaza, New York, NY 10001', latitude: 40.7505, longitude: -73.9934 },
  OKC: { nickname: 'Thunder', headCoach: 'Mark Daigneault', arenaCapacity: 18203, arenaOpenedYear: 2002, arenaAddress: '100 W Reno Ave, Oklahoma City, OK 73102', latitude: 35.4634, longitude: -97.5151 },
  ORL: { nickname: 'Magic', headCoach: 'Jamahl Mosley', arenaCapacity: 18846, arenaOpenedYear: 2010, arenaAddress: '400 W Church St, Orlando, FL 32801', latitude: 28.5392, longitude: -81.3839 },
  PHI: { nickname: 'Sixers', headCoach: 'Nick Nurse', arenaCapacity: 20478, arenaOpenedYear: 1996, arenaAddress: '3601 S Broad St, Philadelphia, PA 19148', latitude: 39.9012, longitude: -75.172 },
  PHX: { nickname: 'Suns', headCoach: 'Mike Budenholzer', arenaCapacity: 17071, arenaOpenedYear: 1992, arenaAddress: '201 E Jefferson St, Phoenix, AZ 85004', latitude: 33.4457, longitude: -112.0712 },
  POR: { nickname: 'Rip City', headCoach: 'Chauncey Billups', arenaCapacity: 19393, arenaOpenedYear: 1995, arenaAddress: '1 N Center Ct St, Portland, OR 97227', latitude: 45.5316, longitude: -122.6668 },
  SAC: { nickname: 'Kings', headCoach: 'Doug Christie', arenaCapacity: 17608, arenaOpenedYear: 2016, arenaAddress: '500 David J Stern Walk, Sacramento, CA 95814', latitude: 38.5802, longitude: -121.4997 },
  SAS: { nickname: 'Silver & Black', headCoach: 'Gregg Popovich', arenaCapacity: 18418, arenaOpenedYear: 2002, arenaAddress: '1 AT&T Center Pkwy, San Antonio, TX 78219', latitude: 29.427, longitude: -98.4375 },
  TOR: { nickname: 'Raps', headCoach: 'Darko Rajaković', arenaCapacity: 19800, arenaOpenedYear: 1999, arenaAddress: '40 Bay St, Toronto, ON M5J 2X2', latitude: 43.6435, longitude: -79.3791 },
  UTA: { nickname: 'Jazz', headCoach: 'Will Hardy', arenaCapacity: 18206, arenaOpenedYear: 1991, arenaAddress: '301 S Temple, Salt Lake City, UT 84101', latitude: 40.7683, longitude: -111.9011 },
  WAS: { nickname: 'Wizards', headCoach: 'Brian Keefe', arenaCapacity: 20356, arenaOpenedYear: 1997, arenaAddress: '601 F St NW, Washington, DC 20004', latitude: 38.8981, longitude: -77.0209 },
};
