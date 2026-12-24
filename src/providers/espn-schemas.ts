import { t, type Static } from 'elysia';

export const EspnCompetitorSchema = t.Object({
  homeAway: t.Union([t.Literal('home'), t.Literal('away')]),
  team: t.Object({
    abbreviation: t.String({ minLength: 2 }),
  }),
  score: t.Optional(t.String()),
  linescores: t.Optional(
    t.Array(
      t.Object({
        value: t.Number(),
      }),
    ),
  ),
});

export const EspnScoreboardSchema = t.Object({
  events: t.Array(
    t.Object({
      id: t.String({ minLength: 1 }),
      date: t.String(),
      competitions: t.Array(
        t.Object({
          status: t.Object({
            period: t.Optional(t.Number()),
            displayClock: t.Optional(t.String()),
            type: t.Object({
              state: t.String(),
            }),
          }),
          competitors: t.Array(EspnCompetitorSchema),
          broadcasts: t.Optional(
            t.Array(
              t.Object({
                market: t.Optional(t.String()),
                names: t.Optional(t.Array(t.String())),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
});

export const EspnScheduleSchema = t.Object({
  events: t.Array(
    t.Object({
      id: t.String({ minLength: 1 }),
      date: t.String(),
      competitions: t.Array(
        t.Object({
          status: t.Object({
            period: t.Optional(t.Number()),
            type: t.Object({
              state: t.String(),
              completed: t.Optional(t.Boolean()),
            }),
          }),
          competitors: t.Array(
            t.Object({
              homeAway: t.Union([t.Literal('home'), t.Literal('away')]),
              team: t.Object({
                abbreviation: t.String({ minLength: 2 }),
              }),
              score: t.Optional(
                t.Union([
                  t.String(),
                  t.Object({
                    value: t.Number(),
                  }),
                ]),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
});

export const EspnStandingsSchema = t.Object({
  children: t.Array(
    t.Object({
      name: t.String(),
      standings: t.Object({
        entries: t.Array(
          t.Object({
            team: t.Object({
              abbreviation: t.String({ minLength: 2 }),
            }),
            stats: t.Array(
              t.Object({
                name: t.String(),
                value: t.Optional(t.Number()),
                displayValue: t.Optional(t.String()),
              }),
            ),
          }),
        ),
      }),
    }),
  ),
});

export const EspnRosterSchema = t.Object({
  coach: t.Optional(
    t.Array(
      t.Object({
        firstName: t.Optional(t.String()),
        lastName: t.Optional(t.String()),
      }),
    ),
  ),
  athletes: t.Array(
    t.Object({
      id: t.String({ minLength: 1 }),
      firstName: t.Optional(t.String()),
      lastName: t.Optional(t.String()),
      fullName: t.Optional(t.String()),
      jersey: t.Optional(t.String()),
      displayHeight: t.Optional(t.String()),
      displayWeight: t.Optional(t.String()),
      dateOfBirth: t.Optional(t.String()),
      birthPlace: t.Optional(
        t.Object({
          city: t.Optional(t.String()),
          state: t.Optional(t.String()),
          country: t.Optional(t.String()),
        }),
      ),
      college: t.Optional(
        t.Object({
          name: t.Optional(t.String()),
        }),
      ),
      draft: t.Optional(
        t.Object({
          year: t.Optional(t.Number()),
          round: t.Optional(t.Number()),
          selection: t.Optional(t.Number()),
          team: t.Optional(
            t.Object({
              displayName: t.Optional(t.String()),
              abbreviation: t.Optional(t.String()),
            }),
          ),
        }),
      ),
      experience: t.Optional(
        t.Object({
          years: t.Optional(t.Number()),
        }),
      ),
      position: t.Optional(
        t.Object({
          abbreviation: t.Optional(t.String()),
        }),
      ),
      headshot: t.Optional(
        t.Object({
          href: t.Optional(t.String()),
        }),
      ),
    }),
  ),
});

export const EspnSummarySchema = t.Object({
  boxscore: t.Optional(
    t.Object({
      players: t.Optional(
        t.Array(
          t.Object({
            team: t.Object({
              abbreviation: t.String({ minLength: 2 }),
            }),
            statistics: t.Array(
              t.Object({
                keys: t.Array(t.String()),
                athletes: t.Array(
                  t.Object({
                    starter: t.Optional(t.Boolean()),
                    didNotPlay: t.Optional(t.Boolean()),
                    athlete: t.Object({
                      id: t.String({ minLength: 1 }),
                      displayName: t.Optional(t.String()),
                      shortName: t.Optional(t.String()),
                      jersey: t.Optional(t.String()),
                      position: t.Optional(
                        t.Object({
                          abbreviation: t.Optional(t.String()),
                        }),
                      ),
                      headshot: t.Optional(
                        t.Object({
                          href: t.Optional(t.String()),
                        }),
                      ),
                    }),
                    stats: t.Array(t.String()),
                  }),
                ),
              }),
            ),
          }),
        ),
      ),
    }),
  ),
});

export const EspnLeadersSchema = t.Object({
  categories: t.Array(
    t.Object({
      name: t.String(),
      names: t.Array(t.String()),
    }),
  ),
  athletes: t.Array(
    t.Object({
      athlete: t.Object({
        id: t.String({ minLength: 1 }),
        displayName: t.Optional(t.String()),
        teamShortName: t.Optional(t.String()),
        position: t.Optional(
          t.Object({
            abbreviation: t.Optional(t.String()),
          }),
        ),
        headshot: t.Optional(
          t.Object({
            href: t.Optional(t.String()),
          }),
        ),
      }),
      categories: t.Array(
        t.Object({
          name: t.String(),
          values: t.Array(t.Number()),
        }),
      ),
    }),
  ),
});

export const EspnAthleteOverviewSchema = t.Object({
  statistics: t.Optional(
    t.Object({
      labels: t.Array(t.String()),
      splits: t.Array(
        t.Object({
          displayName: t.Optional(t.String()),
          stats: t.Array(t.String()),
        }),
      ),
    }),
  ),
  gameLog: t.Optional(
    t.Object({
      statistics: t.Optional(
        t.Array(
          t.Object({
            names: t.Optional(t.Array(t.String())),
            labels: t.Optional(t.Array(t.String())),
            events: t.Optional(
              t.Array(
                t.Object({
                  eventId: t.String(),
                  stats: t.Array(t.String()),
                }),
              ),
            ),
          }),
        ),
      ),
      events: t.Optional(
        t.Record(
          t.String(),
          t.Object({
            gameDate: t.Optional(t.String()),
            atVs: t.Optional(t.String()),
            opponent: t.Optional(
              t.Object({
                displayName: t.Optional(t.String()),
                abbreviation: t.Optional(t.String()),
                logo: t.Optional(t.String()),
              }),
            ),
          }),
        ),
      ),
    }),
  ),
});

export const EspnGameRecordsSchema = t.Object({
  header: t.Optional(
    t.Object({
      competitions: t.Optional(
        t.Array(
          t.Object({
            competitors: t.Array(
              t.Object({
                homeAway: t.Union([t.Literal('home'), t.Literal('away')]),
                record: t.Optional(
                  t.Array(
                    t.Object({
                      type: t.Optional(t.String()),
                      summary: t.Optional(t.String()),
                      displayValue: t.Optional(t.String()),
                    }),
                  ),
                ),
              }),
            ),
          }),
        ),
      ),
    }),
  ),
});

export const EspnTeamStatsSchema = t.Object({
  results: t.Optional(
    t.Object({
      stats: t.Optional(
        t.Object({
          categories: t.Array(
            t.Object({
              name: t.String(),
              stats: t.Array(
                t.Object({
                  name: t.String(),
                  value: t.Number(),
                }),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
});

export type EspnScoreboardPayload = Static<typeof EspnScoreboardSchema>;
export type EspnSchedulePayload = Static<typeof EspnScheduleSchema>;
export type EspnStandingsPayload = Static<typeof EspnStandingsSchema>;
export type EspnRosterPayload = Static<typeof EspnRosterSchema>;
export type EspnSummaryPayload = Static<typeof EspnSummarySchema>;
export type EspnLeadersPayload = Static<typeof EspnLeadersSchema>;
export type EspnAthleteOverviewPayload = Static<
  typeof EspnAthleteOverviewSchema
>;
export type EspnGameRecordsPayload = Static<typeof EspnGameRecordsSchema>;
export type EspnTeamStatsPayload = Static<typeof EspnTeamStatsSchema>;
