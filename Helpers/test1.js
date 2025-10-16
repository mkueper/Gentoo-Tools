(() => {
  "use strict";
  var e,
    n = {
      178: (e, n, t) => {
        Object.defineProperty(n, "__esModule", { value: !0 }),
          (n.Counter = void 0);
        var i = t(0).__importStar(t(1)),
          o = t(43);
        n.Counter = function (e) {
          var n = e.start,
            t = e.end,
            a = e.duration,
            r = (0, o.useStateRef)(n),
            l = r[0],
            u = r[1],
            d = r[2],
            c = (0, i.useRef)(),
            p = (0, i.useRef)(),
            s = function (e) {
              c.current || (c.current = e);
              var i = Math.min((e - c.current) / a, 1),
                o = Math.floor(i * (t - n) + n);
              d.current !== o && u(o),
                i < 1 && (p.current = window.requestAnimationFrame(s));
            };
          return (
            (0, i.useEffect)(function () {
              return (
                (p.current = window.requestAnimationFrame(s)),
                function () {
                  p.current && window.cancelAnimationFrame(p.current);
                }
              );
            }, []),
            i.default.createElement(i.default.Fragment, null, l)
          );
        };
      },
      177: (e, n, t) => {
        Object.defineProperty(n, "__esModule", { value: !0 }),
          (n.Counter = void 0);
        var i = t(178);
        Object.defineProperty(n, "Counter", {
          enumerable: !0,
          get: function () {
            return i.Counter;
          },
        });
      },
      172: (e, n, t) => {
        Object.defineProperty(n, "__esModule", { value: !0 });
        var i = t(0),
          o = i.__importStar(t(1)),
          a = i.__importDefault(t(37)),
          r = t(3),
          l = t(10),
          u = i.__importDefault(t(181)),
          d = i.__importDefault(t(185));
        n.default = function (e) {
          var n = (0, o.useContext)(r.GlobalContext),
            t = e.interaction,
            c = e.interactionResults;
          return o.default.createElement(
            r.PollProvider,
            { interaction: t, preview: !!n.query.preview },
            o.default.createElement(r.PollConsumer, null, function (n) {
              return (function (n) {
                var p = n.votes,
                  s = t.slides
                    .filter(function (e) {
                      return p.find(function (n) {
                        return n.slideId === e.id;
                      });
                    })
                    .map(function (e) {
                      return e.id;
                    }),
                  f = s.length === t.slides.length,
                  m = !!(t.endDate && t.endDate < Date.now()),
                  g = (0, r.getPollTotalVotes)(c.results),
                  x = n.votes
                    ? (0, r.getPollSympathizersCount)(c.results, n.votes)
                    : 1,
                  h = i.__assign(
                    {
                      votes: n.votes,
                      selection: n.selection,
                      votedSlideIds: s,
                      completed: f,
                      expired: m,
                      stoppedAtSlide: (function () {
                        if (t.secretPoll && m) return 0;
                        var e = 0;
                        return (
                          s.length &&
                            (t.intro && e++,
                            t.slides.length > 1 && (e += s.length)),
                          e
                        );
                      })(),
                      totalVoteCount: g,
                      userVoteCount: x,
                    },
                    e
                  );
                return t.layout === l.InteractionLayout.Fullscreen
                  ? o.default.createElement(u.default, i.__assign({}, h))
                  : t.layout === l.InteractionLayout.Light
                  ? o.default.createElement(a.default, i.__assign({}, h))
                  : o.default.createElement(d.default, i.__assign({}, h));
              })(n);
            })
          );
        };
      },
      142: (e, n, t) => {
        var i = t(0),
          o = i.__importDefault(t(16)),
          a = i.__importDefault(t(172));
        new o.default(a.default).start();
      },
      181: (e, n, t) => {
        Object.defineProperty(n, "__esModule", { value: !0 });
        var i = t(0),
          o = i.__importStar(t(1)),
          a = t(44),
          r = i.__importDefault(t(183)),
          l = t(3),
          u = t(184);
        n.default = function (e) {
          var n = e.interaction,
            t = e.interactionResults,
            i = e.votes,
            d = e.expired,
            c = n.slides,
            p = (0, o.useContext)(l.PollContext),
            s = i.length > 0,
            f = c.length ? c[0].id : "",
            m = c.length ? c[0].options : [],
            g = i.filter(function (e) {
              return f === e.slideId;
            }),
            x = t.results.filter(function (e) {
              return e.slideId === f;
            }),
            h = x
              .map(function (e) {
                return e.value;
              })
              .reduce(function (e, n) {
                return e + n;
              }, 0),
            _ = function (e) {
              var n = x.find(function (n) {
                  return n.optionId === e;
                }),
                t = !!g.find(function (n) {
                  return n.optionId === e;
                }),
                i = n ? n.value : 0;
              return t && i++, i;
            };
          return o.default.createElement(
            u.Wrapper,
            null,
            o.default.createElement(
              u.Header,
              null,
              o.default.createElement(
                u.Title,
                null,
                o.default.createElement(a.TextFit, {
                  maxHeight: 180,
                  maxFontSize: 40,
                  text: n.title,
                })
              ),
              o.default.createElement(
                u.TotalVotes,
                null,
                "".concat(h.toLocaleString(), " Stimmen")
              )
            ),
            o.default.createElement(
              u.OptionsWrapper,
              null,
              m.map(function (e) {
                return o.default.createElement(r.default, {
                  key: "option-".concat(e.id),
                  text: e.content,
                  percent:
                    ((t = e.id),
                    (i = !!g.find(function (e) {
                      return e.optionId === t;
                    })),
                    s ? (0, l.getPollOptionVotesPercent)(x, t, !0, i) : 0),
                  votes: _(e.id),
                  voted: s,
                  onClick: function () {
                    d ||
                      s ||
                      p.onVote({
                        interactionId: n.id,
                        optionId: e.id,
                        slideId: f,
                      });
                  },
                });
                var t, i;
              })
            ),
            o.default.createElement(
              u.ThankYou,
              null,
              s &&
                o.default.createElement(
                  u.FadeInText,
                  { delay: 800 },
                  "Danke! BILD - deine Stimme zÃ¤hlt!"
                )
            )
          );
        };
      },
      183: (e, n, t) => {
        Object.defineProperty(n, "__esModule", { value: !0 });
        var i,
          o,
          a,
          r,
          l,
          u,
          d = t(0),
          c = d.__importDefault(t(1)),
          p = d.__importStar(t(2)),
          s = p.default.div(
            i ||
              (i = d.__makeTemplateObject(
                ["\n  width: 100%;\n  margin: 6px 7px;\n"],
                ["\n  width: 100%;\n  margin: 6px 7px;\n"]
              ))
          ),
          f = p.default.div(
            o ||
              (o = d.__makeTemplateObject(
                [
                  "\n  position: relative;\n  border-width: 1px;\n  border-style: solid;\n  border-color: ",
                  ";\n  border-radius: 8px;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 44px;\n  cursor: ",
                  ';\n  overflow: hidden;\n  margin-bottom: 4px;\n  font-family: "Gotham", Helvetica, Tahoma, sans-serif;\n  color: #ffffff;\n  ',
                  ";\n",
                ],
                [
                  "\n  position: relative;\n  border-width: 1px;\n  border-style: solid;\n  border-color: ",
                  ";\n  border-radius: 8px;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 44px;\n  cursor: ",
                  ';\n  overflow: hidden;\n  margin-bottom: 4px;\n  font-family: "Gotham", Helvetica, Tahoma, sans-serif;\n  color: #ffffff;\n  ',
                  ";\n",
                ]
              )),
            function (e) {
              return e.voted ? "#fe0101" : "#ffffff";
            },
            function (e) {
              return e.voted ? "unset" : "pointer";
            },
            function (e) {
              return !e.voted && m;
            }
          ),
          m = (0, p.css)(
            a ||
              (a = d.__makeTemplateObject(
                [
                  "\n  &:hover {\n    border-color: #495057;\n    color: #495057;\n    background-color: #000000;\n  }\n",
                ],
                [
                  "\n  &:hover {\n    border-color: #495057;\n    color: #495057;\n    background-color: #000000;\n  }\n",
                ]
              ))
          ),
          g = p.default.div(
            r ||
              (r = d.__makeTemplateObject(
                [
                  "\n  position: absolute;\n  top: 0;\n  left: 0;\n  height: 100%;\n  background-color: #fe0101;\n  border-radius: 0 8px 8px 0;\n  width: ",
                  "%;\n  transition: width 800ms ease-in;\n",
                ],
                [
                  "\n  position: absolute;\n  top: 0;\n  left: 0;\n  height: 100%;\n  background-color: #fe0101;\n  border-radius: 0 8px 8px 0;\n  width: ",
                  "%;\n  transition: width 800ms ease-in;\n",
                ]
              )),
            function (e) {
              return e.percent;
            }
          ),
          x = p.default.span(
            l ||
              (l = d.__makeTemplateObject(
                [
                  "\n  position: relative;\n  font-size: 16px;\n  font-weight: 600;\n  letter-spacing: 0.3px;\n  text-align: center;\n  margin: 0 10px;\n",
                ],
                [
                  "\n  position: relative;\n  font-size: 16px;\n  font-weight: 600;\n  letter-spacing: 0.3px;\n  text-align: center;\n  margin: 0 10px;\n",
                ]
              ))
          ),
          h = p.default.span(
            u ||
              (u = d.__makeTemplateObject(
                [
                  "\n  font-size: 12px;\n  font-weight: 600;\n  text-align: center;\n  margin: 0 10px;\n",
                ],
                [
                  "\n  font-size: 12px;\n  font-weight: 600;\n  text-align: center;\n  margin: 0 10px;\n",
                ]
              ))
          );
        n.default = function (e) {
          return c.default.createElement(
            s,
            null,
            c.default.createElement(
              f,
              { onClick: e.onClick, onTouchEnd: e.onClick, voted: e.voted },
              c.default.createElement(g, { percent: e.percent }),
              c.default.createElement(x, null, e.text)
            ),
            c.default.createElement(
              h,
              null,
              e.voted && "".concat(e.votes, " Stimmen")
            )
          );
        };
      },
      184: (e, n, t) => {
        Object.defineProperty(n, "__esModule", { value: !0 }),
          (n.ThankYou =
            n.FadeInText =
            n.OptionsWrapper =
            n.TotalVotes =
            n.Title =
            n.Header =
            n.Wrapper =
              void 0);
        var i,
          o,
          a,
          r,
          l,
          u,
          d,
          c = t(0),
          p = c.__importDefault(t(2)),
          s = t(6);
        (n.Wrapper = p.default.div(
          i ||
            (i = c.__makeTemplateObject(
              [
                "\n  display: flex;\n  flex-direction: column;\n  justify-content: space-around;\n  align-items: center;\n  position: fixed;\n  height: 100%;\n  width: 100%;\n  text-align: center;\n  background: #212529;\n  font-family: ",
                ";\n  color: #ffffff;\n  user-select: none;\n",
              ],
              [
                "\n  display: flex;\n  flex-direction: column;\n  justify-content: space-around;\n  align-items: center;\n  position: fixed;\n  height: 100%;\n  width: 100%;\n  text-align: center;\n  background: #212529;\n  font-family: ",
                ";\n  color: #ffffff;\n  user-select: none;\n",
              ]
            )),
          function (e) {
            return e.theme.globals.fontFamilyExtra;
          }
        )),
          (n.Header = p.default.div(
            o ||
              (o = c.__makeTemplateObject(
                ["\n  margin: 0 32px;\n"],
                ["\n  margin: 0 32px;\n"]
              ))
          )),
          (n.Title = p.default.div(
            a ||
              (a = c.__makeTemplateObject(
                [
                  "\n  font-family: ",
                  ";\n  line-height: 0.9;\n  margin-bottom: 20px;\n",
                ],
                [
                  "\n  font-family: ",
                  ";\n  line-height: 0.9;\n  margin-bottom: 20px;\n",
                ]
              )),
            function (e) {
              return e.theme.globals.fontFamilyExtra2;
            }
          )),
          (n.TotalVotes = p.default.div(
            r ||
              (r = c.__makeTemplateObject(
                [
                  "\n  text-transform: uppercase;\n  font-size: 12px;\n  font-weight: 800;\n  opacity: 0.8;\n  letter-spacing: 0.5px;\n",
                ],
                [
                  "\n  text-transform: uppercase;\n  font-size: 12px;\n  font-weight: 800;\n  opacity: 0.8;\n  letter-spacing: 0.5px;\n",
                ]
              ))
          )),
          (n.OptionsWrapper = p.default.div(
            l ||
              (l = c.__makeTemplateObject(
                [
                  "\n  display: flex;\n  flex-direction: column;\n  justify-content: space-around;\n  align-items: center;\n  width: 100%;\n  max-width: 375px;\n  padding: 0 32px;\n",
                ],
                [
                  "\n  display: flex;\n  flex-direction: column;\n  justify-content: space-around;\n  align-items: center;\n  width: 100%;\n  max-width: 375px;\n  padding: 0 32px;\n",
                ]
              ))
          )),
          (n.FadeInText = p.default.span(
            u ||
              (u = c.__makeTemplateObject(
                [
                  "\n  opacity: 0;\n  animation: ",
                  " 150ms ease-in\n    ",
                  "ms;\n  animation-fill-mode: forwards;\n",
                ],
                [
                  "\n  opacity: 0;\n  animation: ",
                  " 150ms ease-in\n    ",
                  "ms;\n  animation-fill-mode: forwards;\n",
                ]
              )),
            s.fadeIn,
            function (e) {
              return e.delay || 150;
            }
          )),
          (n.ThankYou = p.default.div(
            d ||
              (d = c.__makeTemplateObject(
                [
                  "\n  font-family: ",
                  ";\n  width: 265px;\n  height: 72px;\n  margin: 15px 32px;\n  font-size: 40px;\n  line-height: 0.9;\n  color: #fe0101;\n",
                ],
                [
                  "\n  font-family: ",
                  ";\n  width: 265px;\n  height: 72px;\n  margin: 15px 32px;\n  font-size: 40px;\n  line-height: 0.9;\n  color: #fe0101;\n",
                ]
              )),
            function (e) {
              return e.theme.globals.fontFamilyExtra2;
            }
          ));
      },
      185: (e, n, t) => {
        Object.defineProperty(n, "__esModule", { value: !0 });
        var i = t(0),
          o = i.__importStar(t(1)),
          a = t(2),
          r = t(45),
          l = t(31),
          u = t(46),
          d = t(25),
          c = i.__importStar(t(34)),
          p = i.__importDefault(t(35)),
          s = t(36),
          f = t(48),
          m = t(3),
          g = i.__importDefault(t(116)),
          x = i.__importDefault(t(5)),
          h = i.__importDefault(t(17)),
          _ = i.__importDefault(t(20)),
          v = i.__importDefault(t(12)),
          b = t(10),
          y = t(21),
          O = t(208),
          k = t(211),
          E = t(212),
          T = t(220),
          w = "intro",
          C = "notice",
          S = "summary",
          j = "summary_secret";
        n.default = function (e) {
          var n = (0, o.useContext)(m.GlobalContext),
            t = (0, o.useContext)(x.default),
            I = (0, o.useContext)(g.default),
            P = e.interaction,
            D = e.interactionResults,
            A = e.votedSlideIds,
            R = e.completed,
            F = e.expired,
            z = e.votes,
            M = e.selection,
            N = e.stoppedAtSlide,
            B = e.totalVoteCount,
            L = e.userVoteCount,
            V = (0, o.useState)(!1),
            U = V[0],
            W = V[1],
            G = (0, o.useState)(!1),
            H = G[0],
            q = G[1],
            Y = (0, o.useRef)(!1),
            X = (0, o.useState)(!1),
            J = X[0],
            K = X[1],
            Q = (0, o.useState)(!1),
            Z = Q[0],
            $ = Q[1],
            ee = (0, o.useState)(""),
            ne = ee[0],
            te = ee[1],
            ie = (0, o.useState)(!1),
            oe = ie[0],
            ae = ie[1],
            re = (0, o.useState)(""),
            le = re[0],
            ue = re[1],
            de = (0, o.useState)(""),
            ce = de[0],
            pe = de[1],
            se = (0, o.useState)(!1),
            fe = se[0],
            me = se[1],
            ge = (0, o.useState)({ previous: !0, next: !0 }),
            xe = ge[0],
            he = ge[1],
            _e = v.default.getImagesData(P);
          (0, o.useEffect)(function () {
            _.default.hasScrolledListener(),
              h.default.subscribe("parent:scroll:finished", function () {
                (Y.current = !0),
                  setTimeout(function () {
                    return Oe(c.SliderActions.next);
                  }, 300);
              }),
              F &&
                !P.secretPoll &&
                (K(!0), te(t.translation.endedPoll), $(!0), ae(!1));
          }, []);
          var ve,
            be,
            ye,
            Oe = function (e, n) {
              _.default.reportAnswerAction(),
                h.default.publish("slider:action:".concat(e), n);
            },
            ke = function () {
              return o.default.createElement(
                a.ThemeConsumer,
                null,
                function (e) {
                  return o.default.createElement(c.default, {
                    timing: 500,
                    selected: N,
                    slides: Te,
                    backgroundImageUrl: P.background,
                    backgroundColor:
                      P.backgroundColor || e.colors.sliderBackground,
                    isSlideVoted: function (e) {
                      return A.includes(e);
                    },
                    onSlideWillChange: function (e) {
                      Te[e] && (W(!1), q(!1), ae(J));
                    },
                    onSlideChanged: function (e) {
                      if (Te[e]) {
                        var n = Te[e],
                          i = !1,
                          o = !1;
                        R &&
                          ((i = e > 0),
                          (o = e < Te.length - 1 && (F || A.includes(n.key)))),
                          (function (e, n, i) {
                            var o,
                              a = t.translation,
                              r = P.slides.length,
                              l = P.slides.findIndex(function (n) {
                                return n.id === e.key;
                              });
                            switch (
                              (ue(
                                (null === (o = e.meta) || void 0 === o
                                  ? void 0
                                  : o.title) || ""
                              ),
                              W(!0),
                              he({ previous: n, next: i }),
                              pe("".concat(l + 1, "/").concat(r)),
                              e.key)
                            ) {
                              case C:
                              case w:
                                pe("");
                                break;
                              case S:
                                pe(a.result),
                                  ue(P.evaluationText || a.pollSummary.title),
                                  te(a.thankYou),
                                  K(!0),
                                  ae(!1),
                                  $(!1);
                                break;
                              case j:
                                pe(a.result),
                                  ue(P.evaluationText || a.thankYou);
                            }
                          })(n, i, o);
                      }
                    },
                    onEnd: function () {
                      P.outro && 1 === P.slides.length && q(!0);
                    },
                  });
                }
              );
            },
            Ee = function (e, t) {
              var i = function () {
                var e = t
                  ? Te.findIndex(function (e) {
                      return e.key.includes(t);
                    })
                  : -1;
                e > -1 ? Oe(c.SliderActions.goto, e) : Oe(c.SliderActions.next);
              };
              setTimeout(function () {
                n.hyperAvailable
                  ? ((Y.current = !1),
                    _.default.scroll(),
                    setTimeout(function () {
                      Y.current || ((Y.current = !0), i());
                    }, 2e3))
                  : i();
              }, e);
            },
            Te = (function () {
              var e,
                a,
                r,
                l,
                d,
                c,
                p = [];
              if (P.secretPoll && F) {
                var s = t.translation.secretSummary,
                  f = s.surveyEndedTitle,
                  m = s.surveyEndedMessage;
                return [
                  ((e = f),
                  (a = m),
                  {
                    key: C,
                    meta: { title: e },
                    backgroundImageUrl: P.background,
                    backgroundColor: P.backgroundColor,
                    children: o.default.createElement(k.PollMessage, {
                      text: a,
                    }),
                  }),
                ];
              }
              return (
                P.intro &&
                  p.push(
                    ((r = P.intro),
                    (l = r.background || P.background),
                    {
                      key: w,
                      meta: { title: r.title },
                      backgroundImageUrl: l,
                      backgroundColor: P.backgroundColor,
                      children: o.default.createElement(u.Intro, {
                        text: r.text,
                        label: r.label,
                        onButtonClick: function () {
                          return Ee(0);
                        },
                        hasBackgroundImage: !!l,
                      }),
                    })
                  ),
                (p = i.__spreadArray(
                  i.__spreadArray([], p, !0),
                  ((d = P.background),
                  (c = P.backgroundColor),
                  P.slides.map(function (e, n) {
                    var t = D.results.filter(function (n) {
                        return n.slideId === e.id;
                      }),
                      a = z.filter(function (n) {
                        return e.id === n.slideId;
                      }),
                      r = M.filter(function (n) {
                        return e.id === n.slideId;
                      });
                    return {
                      key: "".concat(e.id),
                      meta: { title: e.title },
                      backgroundImageUrl: e.background || d,
                      backgroundColor: c,
                      centerize: !0,
                      children: o.default.createElement(
                        O.PollBody,
                        {
                          questionImage: e.questionImage,
                          multipleChoice: e.multipleChoice,
                        },
                        o.default.createElement(E.PollOptions, {
                          key: n,
                          results: t,
                          interactionId: P.id,
                          slide: e,
                          userVotes: i.__spreadArray(
                            i.__spreadArray([], a, !0),
                            r,
                            !0
                          ),
                          isFinished: a.length > 0,
                          isSecret: P.secretPoll,
                          layout: P.layout,
                          isEnded: F,
                          onNext: Ee,
                        })
                      ),
                    };
                  })),
                  !0
                )),
                P.slides.length > 1 &&
                  !F &&
                  p.push(
                    (function () {
                      var e;
                      if (P.secretPoll) {
                        var i = P.endDate,
                          a = P.evaluationTextarea,
                          r = t.translation.secretSummary,
                          l = r.defaultText;
                        if (i) {
                          var u = new Date(i);
                          u.setDate(u.getDate() + 1),
                            (l = r.defaultTextWithEndDate(
                              u.toLocaleDateString()
                            ));
                        }
                        return {
                          key: j,
                          backgroundImageUrl: P.background,
                          backgroundColor: P.backgroundColor,
                          children: o.default.createElement(k.PollMessage, {
                            text: a || l,
                            onLoad: function () {
                              return q(!0);
                            },
                          }),
                        };
                      }
                      var d =
                        (null === (e = P.outro) || void 0 === e
                          ? void 0
                          : e.outroType) === b.OutroType.RegistrationForm
                          ? function () {
                              return q(!0);
                            }
                          : void 0;
                      return {
                        key: S,
                        backgroundImageUrl: P.background,
                        backgroundColor: P.backgroundColor,
                        children: o.default.createElement(T.PollSummary, {
                          icons: n.icons,
                          showDetails:
                            1 === P.slides.length && !P.hideParticipantsCount,
                          totalVoteCount: B,
                          userVoteCount: L,
                          sharingTitle: (0, y.getSharingTitle)(P),
                          onCtaClick: d,
                          onLoad: function () {
                            return q(!0);
                          },
                        }),
                      };
                    })()
                  ),
                p
              );
            })();
          return o.default.createElement(
            o.default.Fragment,
            null,
            ((be = D.participantsCount),
            (ye = I.votes.length > 0 ? be + 1 : be),
            o.default.createElement(
              f.Wrapper,
              null,
              o.default.createElement(
                p.default,
                {
                  icons: n.icons,
                  visible: U,
                  navigation: xe,
                  onNavigationClick: function (e, n) {
                    Oe(n);
                  },
                },
                le
              ),
              o.default.createElement(
                f.Stage,
                null,
                o.default.createElement(
                  f.Group,
                  null,
                  o.default.createElement(
                    f.Relative,
                    null,
                    ke(),
                    o.default.createElement(
                      o.default.Fragment,
                      null,
                      J &&
                        o.default.createElement(
                          s.Subline,
                          {
                            overlay: !0,
                            dismiss: oe,
                            showCloseButton: Z,
                            onClose: function () {
                              K(!1), te(""), ae(!1), $(!1);
                            },
                          },
                          ne
                        ),
                      fe &&
                        o.default.createElement(r.CopyrightOverlay, {
                          onClose: function () {
                            return me(!1);
                          },
                          imagesData: _e,
                        })
                    )
                  ),
                  o.default.createElement(l.Footer, {
                    participants: ye,
                    hideParticipantsCount: P.hideParticipantsCount,
                    onCopyrightClick: function () {
                      return me(!0);
                    },
                    hasCopyrights: _e.length > 0,
                    leftText: ce,
                    icons: n.icons,
                    privacyPolicyLink: P.privacyPolicyLink1plusX,
                    onShareClick: function (e) {
                      var t = (0, y.getSharingTitle)(P);
                      (0, y.handleShare)(e, t, n.brandSettings.xHandle);
                    },
                  })
                )
              )
            )),
            (ve = e.interaction.outro) && H
              ? (0, d.renderOutro)(ve, { globals: n, locale: t }, function () {
                  return q(!H);
                })
              : null
          );
        };
      },
      208: (e, n, t) => {
        Object.defineProperty(n, "__esModule", { value: !0 }),
          (n.PollBody = void 0);
        var i = t(0),
          o = i.__importStar(t(1)),
          a = i.__importDefault(t(123)),
          r = i.__importDefault(t(5)),
          l = t(210);
        n.PollBody = function (e) {
          var n = e.questionImage,
            t = e.multipleChoice,
            i = (0, o.useContext)(r.default);
          return o.default.createElement(
            l.Section,
            null,
            n && o.default.createElement(a.default, { imageUrl: n }),
            t &&
              o.default.createElement(
                l.LabelWrapper,
                null,
                o.default.createElement(
                  l.Label,
                  null,
                  i.translation.pollMultipleChoiceLabel
                )
              ),
            o.default.createElement(
              l.PollOptionsWrapper,
              { noMarginTop: !n },
              e.children
            )
          );
        };
      },
      211: (e, n, t) => {
        Object.defineProperty(n, "__esModule", { value: !0 }),
          (n.PollMessage = void 0);
        var i = t(0),
          o = i.__importDefault(t(1)),
          a = i.__importDefault(t(2)),
          r = t(9),
          l = (function (e) {
            function n() {
              return (null !== e && e.apply(this, arguments)) || this;
            }
            return (
              i.__extends(n, e),
              (n.prototype.render = function () {
                var e = this.props,
                  n = e.text,
                  t = e.buttonText,
                  i = e.onCtaClick;
                return o.default.createElement(
                  o.default.Fragment,
                  null,
                  o.default.createElement(
                    p,
                    null,
                    o.default.createElement(
                      s,
                      null,
                      o.default.createElement(f, null, n)
                    )
                  ),
                  t && i && o.default.createElement(r.Button, { onClick: i }, t)
                );
              }),
              (n.prototype.componentDidMount = function () {
                var e = this.props.onLoad;
                e &&
                  setTimeout(function () {
                    return e();
                  }, 3e3);
              }),
              n
            );
          })(o.default.Component);
        n.PollMessage = l;
        var u,
          d,
          c,
          p = a.default.div(
            u ||
              (u = i.__makeTemplateObject(
                [
                  "\n  align-self: flex-start;\n  display: flex;\n  justify-content: center;\n  margin: 20px;\n",
                ],
                [
                  "\n  align-self: flex-start;\n  display: flex;\n  justify-content: center;\n  margin: 20px;\n",
                ]
              ))
          ),
          s = a.default.div(
            d ||
              (d = i.__makeTemplateObject(
                [
                  "\n  background-color: ",
                  ";\n  padding: 20px;\n  width: 100%;\n",
                ],
                [
                  "\n  background-color: ",
                  ";\n  padding: 20px;\n  width: 100%;\n",
                ]
              )),
            function (e) {
              return e.theme.colors.white;
            }
          ),
          f = a.default.p(
            c ||
              (c = i.__makeTemplateObject(
                [
                  "\n  color: ",
                  ";\n  font-size: ",
                  ";\n  line-height: ",
                  ";\n",
                ],
                ["\n  color: ", ";\n  font-size: ", ";\n  line-height: ", ";\n"]
              )),
            function (e) {
              return e.theme.colors.fontText;
            },
            function (e) {
              return e.theme.typography.h600;
            },
            function (e) {
              return e.theme.typography.h800;
            }
          );
      },
      212: (e, n, t) => {
        Object.defineProperty(n, "__esModule", { value: !0 }),
          (n.PollOptions = void 0);
        var i = t(0),
          o = i.__importStar(t(1)),
          a = t(125),
          r = t(126),
          l = t(9),
          u = t(3),
          d = i.__importDefault(t(5)),
          c = t(10);
        n.PollOptions = function (e) {
          var n = (0, o.useContext)(u.PollContext),
            t = (0, o.useContext)(d.default),
            i = e.layout,
            p = e.results,
            s = e.slide,
            f = e.interactionId,
            m = e.userVotes,
            g = e.isSecret,
            x = e.isEnded,
            h = e.isFinished,
            _ = e.onNext,
            v = m.length > 0,
            b = function (e, t) {
              !x &&
                n &&
                (s.multipleChoice ? n.onSelect(e) : (n.onVote(e), _(2500, t)));
            },
            y = function (e) {
              if (m.length)
                return !!m.find(function (n) {
                  return n.optionId === e.id;
                })
                  ? "vote"
                  : void 0;
            },
            O = function (e) {
              var n = !!m.find(function (n) {
                return n.optionId === e.id;
              });
              return s.multipleChoice && !n
                ? "normal"
                : x || v
                ? "results"
                : "normal";
            },
            k = function (e) {
              var n = !!m.find(function (n) {
                return n.optionId === e.id;
              });
              return (function (e, n) {
                return x || h
                  ? (0, u.getPollOptionVotesPercent)(p, e, h, n)
                  : 0;
              })(e.id, n);
            },
            E =
              i === c.InteractionLayout.Text
                ? o.default.createElement(r.TextOptions, {
                    type: "poll",
                    interactionId: f,
                    slideId: s.id,
                    options: s.options,
                    onVote: b,
                    resolveOption: y,
                    resolveOptionMode: O,
                    resolvePercent: k,
                    isClickable: !h && !x,
                    isSecret: g || s.multipleChoice,
                  })
                : o.default.createElement(a.ImageOptions, {
                    type: "poll",
                    interactionId: f,
                    slideId: s.id,
                    options: s.options,
                    onVote: b,
                    resolveOption: y,
                    resolveOptionMode: O,
                    resolvePercent: k,
                    isClickable: !h && !x,
                    isSecret: g || s.multipleChoice,
                  });
          return o.default.createElement(
            o.default.Fragment,
            null,
            E,
            s.multipleChoice &&
              o.default.createElement(l.FormButton, {
                fullWidth: !0,
                disabled: h || 0 === m.length,
                onClick: function () {
                  !x && n && (n.onConfirmSelection(), _(0));
                },
                label: t.translation.next,
              })
          );
        };
      },
      220: (e, n, t) => {
        Object.defineProperty(n, "__esModule", { value: !0 }),
          (n.PollSummary = void 0);
        var i = t(0),
          o = i.__importStar(t(1)),
          a = i.__importDefault(t(2)),
          r = t(9),
          l = i.__importStar(t(127)),
          u = t(3),
          d = i.__importDefault(t(5)),
          c = t(21);
        n.PollSummary = function (e) {
          var n = (0, o.useState)(!1),
            t = n[0],
            i = n[1],
            a = (0, o.useContext)(u.GlobalContext),
            p = (0, o.useContext)(d.default),
            s = e.onCtaClick,
            g = e.sharingTitle,
            x = e.icons,
            h = e.userVoteCount,
            _ = e.totalVoteCount,
            v = e.showDetails,
            b = e.onLoad;
          (0, o.useEffect)(function () {
            b &&
              setTimeout(function () {
                return b();
              }, 4500),
              setTimeout(function () {
                return i(!0);
              }, 1500);
          }, []);
          var y = (0, o.useCallback)(function (e) {
            var n;
            (0,
            c.handleShare)(e, g, null === (n = a.brandSettings) || void 0 === n ? void 0 : n.xHandle);
          }, []);
          return o.default.createElement(
            f,
            null,
            t &&
              o.default.createElement(
                m,
                null,
                o.default.createElement(l.default, {
                  type: l.ResultType.percent,
                  resultText: p.translation.pollSummary.resultText,
                  onShareClick: y,
                  icons: x,
                  userVoteCount: h,
                  totalVoteCount: _,
                  showDetails: v,
                })
              ),
            t &&
              s &&
              o.default.createElement(
                r.Button,
                { onClick: s },
                p.translation.registerAgain
              )
          );
        };
        var p,
          s,
          f = a.default.div(
            p ||
              (p = i.__makeTemplateObject(
                ["\n  min-height: 361px;\n  width: 90%;\n  margin: 0 auto;\n"],
                ["\n  min-height: 361px;\n  width: 90%;\n  margin: 0 auto;\n"]
              ))
          ),
          m = a.default.div(
            s ||
              (s = i.__makeTemplateObject(
                [
                  "\n  display: flex;\n  justify-content: center;\n  margin: 20px 0;\n",
                ],
                [
                  "\n  display: flex;\n  justify-content: center;\n  margin: 20px 0;\n",
                ]
              ))
          );
      },
      210: (e, n, t) => {
        Object.defineProperty(n, "__esModule", { value: !0 }),
          (n.Label =
            n.LabelWrapper =
            n.PollOptionsWrapper =
            n.Section =
              void 0);
        var i,
          o,
          a,
          r,
          l = t(0),
          u = l.__importDefault(t(2));
        (n.Section = u.default.section(
          i ||
            (i = l.__makeTemplateObject(
              [
                "\n  display: block;\n  margin: 0 auto;\n  width: 100%;\n  max-width: 510px;\n  @media ",
                " {\n    max-width: 310px;\n  }\n\n  padding: ",
                "px\n    ",
                "px;\n\n  @media ",
                " {\n    padding: ",
                "px\n      ",
                "px;\n  }\n",
              ],
              [
                "\n  display: block;\n  margin: 0 auto;\n  width: 100%;\n  max-width: 510px;\n  @media ",
                " {\n    max-width: 310px;\n  }\n\n  padding: ",
                "px\n    ",
                "px;\n\n  @media ",
                " {\n    padding: ",
                "px\n      ",
                "px;\n  }\n",
              ]
            )),
          function (e) {
            return e.theme.breakpoints.mobile;
          },
          function (e) {
            return e.theme.spacing.desktop.s500;
          },
          function (e) {
            return e.theme.spacing.desktop.s800;
          },
          function (e) {
            return e.theme.breakpoints.mobile;
          },
          function (e) {
            return e.theme.spacing.mobile.s500;
          },
          function (e) {
            return e.theme.spacing.mobile.s500;
          }
        )),
          (n.PollOptionsWrapper = u.default.div(
            o ||
              (o = l.__makeTemplateObject(
                [
                  "\n  display: flex;\n  margin: 0 auto;\n  align-items: center;\n  justify-content: space-between;\n  flex-flow: wrap;\n  margin-top: ",
                  "px;\n  max-width: 384px;\n",
                ],
                [
                  "\n  display: flex;\n  margin: 0 auto;\n  align-items: center;\n  justify-content: space-between;\n  flex-flow: wrap;\n  margin-top: ",
                  "px;\n  max-width: 384px;\n",
                ]
              )),
            function (e) {
              return e.noMarginTop ? 0 : e.theme.spacing.desktop.s500;
            }
          )),
          (n.LabelWrapper = u.default.div(
            a ||
              (a = l.__makeTemplateObject(
                [
                  "\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 15px 0;\n  @media ",
                  " {\n    margin: 10px 0;\n  }\n",
                ],
                [
                  "\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 15px 0;\n  @media ",
                  " {\n    margin: 10px 0;\n  }\n",
                ]
              )),
            function (e) {
              return e.theme.breakpoints.mobile;
            }
          )),
          (n.Label = u.default.div(
            r ||
              (r = l.__makeTemplateObject(
                [
                  "\n  text-align: center;\n  font-size: 12px;\n  color: ",
                  ";\n  background: ",
                  ";\n  padding: 3px;\n",
                ],
                [
                  "\n  text-align: center;\n  font-size: 12px;\n  color: ",
                  ";\n  background: ",
                  ";\n  padding: 3px;\n",
                ]
              )),
            function (e) {
              return e.theme.colors.pollMultipleChoiceLabelColor;
            },
            function (e) {
              return e.theme.colors.pollMultipleChoiceLabelBackground;
            }
          ));
      },
      37: (e, n, t) => {
        Object.defineProperty(n, "__esModule", { value: !0 }),
          (n.RESTING_BEFORE_ANIMATE_PROGRESSBAR =
            n.RESTING_BEFORE_FADE_IN_RESULTS =
            n.ANIMATION_DURATION =
            n.FADE_DURATION =
            n.Animation =
              void 0);
        var i,
          o = t(0),
          a = o.__importStar(t(1)),
          r = t(3),
          l = t(173),
          u = o.__importStar(t(180));
        !(function (e) {
          (e[(e.FADE_OUT = 0)] = "FADE_OUT"), (e[(e.FADE_IN = 1)] = "FADE_IN");
        })((i = n.Animation || (n.Animation = {}))),
          (n.FADE_DURATION = 300),
          (n.ANIMATION_DURATION = 450),
          (n.RESTING_BEFORE_FADE_IN_RESULTS = 100),
          (n.RESTING_BEFORE_ANIMATE_PROGRESSBAR = 50);
        n.default = function (e) {
          var t = e.interaction,
            o = e.interactionResults,
            d = e.votes,
            c = o.participantsCount,
            p = o.results,
            s = (0, a.useContext)(r.PollContext),
            f = t.slides[0],
            m = f.options,
            g = d.length > 0,
            x = g ? c + 1 : c,
            h = a.default.useState(g)[0],
            _ = a.default.useState(),
            v = _[0],
            b = _[1];
          (0, a.useEffect)(
            function () {
              if (v === i.FADE_OUT) {
                var e = window.setTimeout(function () {
                  b(i.FADE_IN);
                }, n.FADE_DURATION + n.RESTING_BEFORE_FADE_IN_RESULTS);
                return function () {
                  return window.clearTimeout(e);
                };
              }
            },
            [v]
          );
          var y = h || (v === i.FADE_IN && g);
          return a.default.createElement(
            u.Center,
            null,
            a.default.createElement(
              u.MainWrapper,
              null,
              a.default.createElement(
                "header",
                null,
                f.topline &&
                  a.default.createElement(u.Topline, null, f.topline),
                a.default.createElement(u.Headline, null, f.title)
              ),
              a.default.createElement(
                u.OptionsWrapper,
                { animation: v },
                m.map(function (e) {
                  return y
                    ? a.default.createElement(l.OptionResult, {
                        key: "result-".concat(e.id),
                        animationDuration: n.ANIMATION_DURATION,
                        animationDelay: h
                          ? n.RESTING_BEFORE_ANIMATE_PROGRESSBAR
                          : n.RESTING_BEFORE_ANIMATE_PROGRESSBAR +
                            n.FADE_DURATION,
                        text: e.content,
                        percent:
                          ((o = e.id),
                          (u = !!d.find(function (e) {
                            return e.optionId === o;
                          })),
                          (0, r.getPollOptionVotesPercent)(p, o, !0, u)),
                      })
                    : a.default.createElement(l.OptionButton, {
                        key: "button-".concat(e.id),
                        text: e.content,
                        onClick: function () {
                          g ||
                            (s.onVote({
                              interactionId: t.id,
                              optionId: e.id,
                              slideId: f.id,
                            }),
                            b(i.FADE_OUT));
                        },
                      });
                  var o, u;
                })
              ),
              a.default.createElement(
                u.Footer,
                null,
                a.default.createElement(
                  u.Participant,
                  null,
                  x.toLocaleString()
                ),
                "abgegebene Stimmen"
              )
            )
          );
        };
      },
      174: (e, n, t) => {
        Object.defineProperty(n, "__esModule", { value: !0 }),
          (n.OptionButton = void 0);
        var i = t(0),
          o = i.__importDefault(t(1)),
          a = i.__importStar(t(175));
        n.OptionButton = function (e) {
          return o.default.createElement(
            a.OptionButton,
            { onClick: e.onClick, "data-qa": "option:button" },
            e.text
          );
        };
      },
      175: (e, n, t) => {
        Object.defineProperty(n, "__esModule", { value: !0 }),
          (n.OptionButton = void 0);
        var i,
          o = t(0),
          a = o.__importDefault(t(2)),
          r = t(22),
          l = t(30),
          u = t(117),
          d = r.colors.bild,
          c = l.theme.margin,
          p = l.theme.breakpoint;
        n.OptionButton = (0, a.default)(u.Option)(
          i ||
            (i = o.__makeTemplateObject(
              [
                "\n  cursor: pointer;\n  background: ",
                ";\n  color: ",
                ";\n  font-weight: 700;\n  border-radius: 8px;\n  padding: ",
                "px ",
                "px;\n  font-size: 18px;\n  @media ",
                " {\n    padding: ",
                "px ",
                "px;\n    font-size: 16px;\n  }\n  @media ",
                " {\n    padding: ",
                "px ",
                "px;\n    font-size: 16px;\n  }\n  &:hover,\n  &:active {\n    background: ",
                ";\n  }\n",
              ],
              [
                "\n  cursor: pointer;\n  background: ",
                ";\n  color: ",
                ";\n  font-weight: 700;\n  border-radius: 8px;\n  padding: ",
                "px ",
                "px;\n  font-size: 18px;\n  @media ",
                " {\n    padding: ",
                "px ",
                "px;\n    font-size: 16px;\n  }\n  @media ",
                " {\n    padding: ",
                "px ",
                "px;\n    font-size: 16px;\n  }\n  &:hover,\n  &:active {\n    background: ",
                ";\n  }\n",
              ]
            )),
          d.red500,
          d.vader0,
          c.large / 2,
          c.large,
          p.medium,
          c.medium / 2,
          c.medium,
          p.small,
          c.medium / 2,
          c.large / 2,
          d.red600
        );
      },
      176: (e, n, t) => {
        Object.defineProperty(n, "__esModule", { value: !0 }),
          (n.OptionResult = void 0);
        var i = t(0),
          o = i.__importStar(t(1)),
          a = t(177),
          r = t(43),
          l = i.__importStar(t(179));
        n.OptionResult = function (e) {
          var n = e.text,
            t = e.percent,
            i = e.animationDelay,
            u = e.animationDuration,
            d = (0, o.useState)(!1),
            c = d[0],
            p = d[1];
          return (
            (0, r.useTimeout)(function () {
              return p(!0);
            }, i),
            o.default.createElement(
              l.OptionResult,
              { "data-qa": "option:result" },
              o.default.createElement(
                l.Result,
                null,
                o.default.createElement(l.ProgressBar, {
                  duration: u,
                  width: c && t > 0 ? "".concat(t, "%") : "1px",
                }),
                o.default.createElement(
                  l.Percent,
                  null,
                  !c && "0",
                  c &&
                    o.default.createElement(a.Counter, {
                      start: 0,
                      end: t,
                      duration: u,
                    }),
                  "%"
                )
              ),
              o.default.createElement(l.Text, null, n)
            )
          );
        };
      },
      179: (e, n, t) => {
        Object.defineProperty(n, "__esModule", { value: !0 }),
          (n.Percent =
            n.Result =
            n.Text =
            n.ProgressBar =
            n.OptionResult =
              void 0);
        var i,
          o,
          a,
          r,
          l,
          u = t(0),
          d = u.__importDefault(t(2)),
          c = t(22),
          p = t(30),
          s = t(117),
          f = c.colors.bild,
          m = p.theme.margin,
          g = p.theme.fontFamily,
          x = p.theme.breakpoint;
        (n.OptionResult = (0, d.default)(s.Option)(
          i ||
            (i = u.__makeTemplateObject(
              ["\n  color: ", ";\n  font-weight: 700;\n"],
              ["\n  color: ", ";\n  font-weight: 700;\n"]
            )),
          f.vader300
        )),
          (n.ProgressBar = d.default.div(
            o ||
              (o = u.__makeTemplateObject(
                [
                  "\n  background: ",
                  ";\n  width: ",
                  ";\n  transition-duration: ",
                  "ms;\n  transition-property: width;\n  transition-timing-function: ease-out;\n",
                ],
                [
                  "\n  background: ",
                  ";\n  width: ",
                  ";\n  transition-duration: ",
                  "ms;\n  transition-property: width;\n  transition-timing-function: ease-out;\n",
                ]
              )),
            f.red500,
            function (e) {
              return e.width;
            },
            function (e) {
              return e.duration;
            }
          )),
          (n.Text = d.default.div(
            a ||
              (a = u.__makeTemplateObject(
                [
                  "\n  text-align: left;\n  padding: 4px ",
                  "px 4px 0;\n  font-size: 18px;\n  @media ",
                  " {\n    padding: 1px ",
                  "px 1px 0;\n    font-size: 16px;\n  }\n  @media ",
                  " {\n    padding: 2px ",
                  "px 2px 0;\n    font-size: 16px;\n  }\n",
                ],
                [
                  "\n  text-align: left;\n  padding: 4px ",
                  "px 4px 0;\n  font-size: 18px;\n  @media ",
                  " {\n    padding: 1px ",
                  "px 1px 0;\n    font-size: 16px;\n  }\n  @media ",
                  " {\n    padding: 2px ",
                  "px 2px 0;\n    font-size: 16px;\n  }\n",
                ]
              )),
            2 * m.large,
            x.medium,
            2 * m.medium,
            x.small,
            m.large
          )),
          (n.Result = d.default.div(
            r ||
              (r = u.__makeTemplateObject(
                ["\n  display: flex;\n"],
                ["\n  display: flex;\n"]
              ))
          )),
          (n.Percent = d.default.div(
            l ||
              (l = u.__makeTemplateObject(
                [
                  "\n  margin-left: 8px;\n  text-align: left;\n  font-family: ",
                  ";\n  font-weight: 800;\n  color: ",
                  ";\n  font-size: 20px;\n  line-height: 24px;\n  width: 69px;\n  @media ",
                  " {\n    font-size: 18px;\n    line-height: 22px;\n    width: 64px;\n  }\n  @media ",
                  " {\n    font-size: 16px;\n    line-height: 20px;\n    width: 54px;\n  }\n",
                ],
                [
                  "\n  margin-left: 8px;\n  text-align: left;\n  font-family: ",
                  ";\n  font-weight: 800;\n  color: ",
                  ";\n  font-size: 20px;\n  line-height: 24px;\n  width: 69px;\n  @media ",
                  " {\n    font-size: 18px;\n    line-height: 22px;\n    width: 64px;\n  }\n  @media ",
                  " {\n    font-size: 16px;\n    line-height: 20px;\n    width: 54px;\n  }\n",
                ]
              )),
            g.gotham,
            f.red500,
            x.medium,
            x.small
          ));
      },
      173: (e, n, t) => {
        Object.defineProperty(n, "__esModule", { value: !0 }),
          (n.OptionResult = n.OptionButton = void 0);
        var i = t(174);
        Object.defineProperty(n, "OptionButton", {
          enumerable: !0,
          get: function () {
            return i.OptionButton;
          },
        });
        var o = t(176);
        Object.defineProperty(n, "OptionResult", {
          enumerable: !0,
          get: function () {
            return o.OptionResult;
          },
        });
      },
      117: (e, n, t) => {
        Object.defineProperty(n, "__esModule", { value: !0 }),
          (n.Option = void 0);
        var i,
          o = t(0),
          a = o.__importDefault(t(2)),
          r = t(30),
          l = r.theme.margin,
          u = r.theme.breakpoint;
        n.Option = a.default.div(
          i ||
            (i = o.__makeTemplateObject(
              [
                "\n  white-space: pre-line;\n  margin-bottom: ",
                "px;\n  @media ",
                " {\n    margin-bottom: ",
                "px;\n  }\n  @media ",
                " {\n    margin-bottom: ",
                "px;\n  }\n",
              ],
              [
                "\n  white-space: pre-line;\n  margin-bottom: ",
                "px;\n  @media ",
                " {\n    margin-bottom: ",
                "px;\n  }\n  @media ",
                " {\n    margin-bottom: ",
                "px;\n  }\n",
              ]
            )),
          l.large / 2,
          u.medium,
          l.medium / 2,
          u.small,
          l.medium / 2
        );
      },
      180: (e, n, t) => {
        Object.defineProperty(n, "__esModule", { value: !0 }),
          (n.Participant =
            n.Footer =
            n.OptionsWrapper =
            n.Headline =
            n.Topline =
            n.MainWrapper =
            n.Center =
              void 0);
        var i,
          o,
          a,
          r,
          l,
          u,
          d,
          c,
          p,
          s = t(0),
          f = s.__importStar(t(2)),
          m = t(6),
          g = t(22),
          x = t(37),
          h = t(30),
          _ = g.colors.bild,
          v = h.theme.margin,
          b = h.theme.fontFamily,
          y = h.theme.breakpoint;
        (n.Center = f.default.div(
          i ||
            (i = s.__makeTemplateObject(
              ["\n  display: flex;\n  justify-content: center;\n"],
              ["\n  display: flex;\n  justify-content: center;\n"]
            ))
        )),
          (n.MainWrapper = f.default.div(
            o ||
              (o = s.__makeTemplateObject(
                [
                  "\n  background: ",
                  ";\n  font-family: ",
                  ";\n  font-size: 16px;\n  line-height: 1.3;\n  width: 100%;\n  max-width: 700px;\n  overflow: hidden;\n  text-align: center;\n  > * {\n    margin: ",
                  "px;\n    @media ",
                  " {\n      margin: ",
                  "px;\n    }\n    @media ",
                  " {\n      margin: ",
                  "px;\n    }\n  }\n",
                ],
                [
                  "\n  background: ",
                  ";\n  font-family: ",
                  ";\n  font-size: 16px;\n  line-height: 1.3;\n  width: 100%;\n  max-width: 700px;\n  overflow: hidden;\n  text-align: center;\n  > * {\n    margin: ",
                  "px;\n    @media ",
                  " {\n      margin: ",
                  "px;\n    }\n    @media ",
                  " {\n      margin: ",
                  "px;\n    }\n  }\n",
                ]
              )),
            _.vader25,
            b.gothamXNarrow,
            v.large,
            y.medium,
            v.medium,
            y.small,
            v.medium
          )),
          (n.Topline = f.default.div(
            a ||
              (a = s.__makeTemplateObject(
                [
                  "\n  color: ",
                  ";\n  line-height: 1.1;\n  font-weight: 700;\n  text-transform: uppercase;\n  margin-bottom: 4px;\n  font-size: 20px;\n  @media ",
                  " {\n    font-size: 18px;\n  }\n  @media ",
                  " {\n    font-size: 16px;\n  }\n",
                ],
                [
                  "\n  color: ",
                  ";\n  line-height: 1.1;\n  font-weight: 700;\n  text-transform: uppercase;\n  margin-bottom: 4px;\n  font-size: 20px;\n  @media ",
                  " {\n    font-size: 18px;\n  }\n  @media ",
                  " {\n    font-size: 16px;\n  }\n",
                ]
              )),
            _.red500,
            y.medium,
            y.small
          )),
          (n.Headline = f.default.div(
            r ||
              (r = s.__makeTemplateObject(
                [
                  "\n  font-family: ",
                  ";\n  line-height: 1;\n  font-weight: 700;\n  color: ",
                  ";\n  font-size: 40px;\n  @media ",
                  " {\n    font-size: 36px;\n  }\n  @media ",
                  " {\n    font-size: 32px;\n  }\n",
                ],
                [
                  "\n  font-family: ",
                  ";\n  line-height: 1;\n  font-weight: 700;\n  color: ",
                  ";\n  font-size: 40px;\n  @media ",
                  " {\n    font-size: 36px;\n  }\n  @media ",
                  " {\n    font-size: 32px;\n  }\n",
                ]
              )),
            b.gothamCondensed,
            _.vader500,
            y.medium,
            y.small
          )),
          (n.OptionsWrapper = f.default.div(
            d ||
              (d = s.__makeTemplateObject(
                ["\n  ", "\n  ", "\n  animation-fill-mode: forwards;\n"],
                ["\n  ", "\n  ", "\n  animation-fill-mode: forwards;\n"]
              )),
            function (e) {
              return (
                e.animation === x.Animation.FADE_OUT &&
                (0, f.css)(
                  l ||
                    (l = s.__makeTemplateObject(
                      ["\n      animation: ", " ", "ms ease-out;\n    "],
                      ["\n      animation: ", " ", "ms ease-out;\n    "]
                    )),
                  m.fadeOut,
                  x.FADE_DURATION
                )
              );
            },
            function (e) {
              return (
                e.animation === x.Animation.FADE_IN &&
                (0, f.css)(
                  u ||
                    (u = s.__makeTemplateObject(
                      ["\n      animation: ", " ", "ms ease-out;\n    "],
                      ["\n      animation: ", " ", "ms ease-out;\n    "]
                    )),
                  m.fadeIn,
                  x.FADE_DURATION
                )
              );
            }
          )),
          (n.Footer = f.default.div(
            c ||
              (c = s.__makeTemplateObject(
                [
                  "\n  color: ",
                  ";\n  font-size: 18px;\n  @media ",
                  " {\n    font-size: 16px;\n  }\n  @media ",
                  " {\n    font-size: 16px;\n  }\n",
                ],
                [
                  "\n  color: ",
                  ";\n  font-size: 18px;\n  @media ",
                  " {\n    font-size: 16px;\n  }\n  @media ",
                  " {\n    font-size: 16px;\n  }\n",
                ]
              )),
            _.vader300,
            y.medium,
            y.small
          )),
          (n.Participant = f.default.span(
            p ||
              (p = s.__makeTemplateObject(
                [
                  "\n  margin-right: 4px;\n  font-weight: 700;\n  &:nth-child(2n) {\n    margin-right: 20px;\n  }\n",
                ],
                [
                  "\n  margin-right: 4px;\n  font-weight: 700;\n  &:nth-child(2n) {\n    margin-right: 20px;\n  }\n",
                ]
              ))
          ));
      },
      30: (e, n) => {
        Object.defineProperty(n, "__esModule", { value: !0 }),
          (n.theme = void 0),
          (n.theme = {
            breakpoint: {
              small: "(max-width: 456px)",
              medium: "(max-width: 700px)",
            },
            margin: { medium: 24, large: 32 },
            fontFamily: {
              gothamXNarrow: '"GothamXNarrow", Helvetica, Tahoma, sans-serif',
              gothamCondensed:
                '"GothamCondensed", Helvetica, Tahoma, sans-serif',
              gotham: '"Gotham", Helvetica, Tahoma, sans-serif',
            },
          });
      },
    },
    t = {};
  function i(e) {
    var o = t[e];
    if (void 0 !== o) return o.exports;
    var a = (t[e] = { exports: {} });
    return n[e](a, a.exports, i), a.exports;
  }
  (i.m = n),
    (e = []),
    (i.O = (n, t, o, a) => {
      if (!t) {
        var r = 1 / 0;
        for (c = 0; c < e.length; c++) {
          for (var [t, o, a] = e[c], l = !0, u = 0; u < t.length; u++)
            (!1 & a || r >= a) && Object.keys(i.O).every((e) => i.O[e](t[u]))
              ? t.splice(u--, 1)
              : ((l = !1), a < r && (r = a));
          if (l) {
            e.splice(c--, 1);
            var d = o();
            void 0 !== d && (n = d);
          }
        }
        return n;
      }
      a = a || 0;
      for (var c = e.length; c > 0 && e[c - 1][2] > a; c--) e[c] = e[c - 1];
      e[c] = [t, o, a];
    }),
    (i.n = (e) => {
      var n = e && e.__esModule ? () => e.default : () => e;
      return i.d(n, { a: n }), n;
    }),
    (i.d = (e, n) => {
      for (var t in n)
        i.o(n, t) &&
          !i.o(e, t) &&
          Object.defineProperty(e, t, { enumerable: !0, get: n[t] });
    }),
    (i.g = (function () {
      if ("object" == typeof globalThis) return globalThis;
      try {
        return this || new Function("return this")();
      } catch (e) {
        if ("object" == typeof window) return window;
      }
    })()),
    (i.o = (e, n) => Object.prototype.hasOwnProperty.call(e, n)),
    (i.r = (e) => {
      "undefined" != typeof Symbol &&
        Symbol.toStringTag &&
        Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }),
        Object.defineProperty(e, "__esModule", { value: !0 });
    }),
    (i.j = 3),
    (() => {
      var e = { 3: 0 };
      i.O.j = (n) => 0 === e[n];
      var n = (n, t) => {
          var o,
            a,
            [r, l, u] = t,
            d = 0;
          if (r.some((n) => 0 !== e[n])) {
            for (o in l) i.o(l, o) && (i.m[o] = l[o]);
            if (u) var c = u(i);
          }
          for (n && n(t); d < r.length; d++)
            (a = r[d]), i.o(e, a) && e[a] && e[a][0](), (e[a] = 0);
          return i.O(c);
        },
        t = (self.webpackChunkla_interactive_web =
          self.webpackChunkla_interactive_web || []);
      t.forEach(n.bind(null, 0)), (t.push = n.bind(null, t.push.bind(t)));
    })(),
    (i.nc = void 0);
  var o = i.O(void 0, [0], () => i(142));
  o = i.O(o);
})();
//# sourceMappingURL=poll-b79270eef6d63e57bf45.js.map
