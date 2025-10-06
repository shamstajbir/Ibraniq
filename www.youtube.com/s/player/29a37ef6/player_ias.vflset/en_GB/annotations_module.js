(function (g) {
  var window = this;
  ("use strict");
  var Bxt = function (Z, I, d) {
      var Y = Y === void 0 ? {} : Y;
      var T;
      return (T = g.vP(
        Z,
        I,
        function () {
          g.zq(T);
          d.apply(Z, arguments);
        },
        Y
      ));
    },
    wtL = function (Z, I) {
      for (
        var d = {}, Y = g.t(I.attributes), T = Y.next();
        !T.done;
        T = Y.next()
      )
        (T = T.value), (d[T.name] = T.nodeValue);
      for (Y = 0; Y < I.childNodes.length; Y++)
        if (((T = I.childNodes[Y]), g.IB(T) && T.nodeType == 1)) {
          if (d[T.tagName]) var f = d[T.tagName];
          else if (T.tagName === "data") {
            T.childNodes.length > 0 &&
              ((f = T.childNodes[0].nodeValue),
              (d[T.tagName] = typeof f === "string" ? f.trim() : f));
            continue;
          } else (f = []), (d[T.tagName] = f);
          T && T.tagName === "TEXT"
            ? T.childNodes.length === 1 && T.childNodes[0].nodeType === 3
              ? f.push(T.childNodes[0].nodeValue)
              : f.push("")
            : T && f.push(wtL(Z, T));
        }
      return d;
    },
    y5 = function (Z, I, d) {
      UF.call(this, Z, I, d);
      this.D = null;
      this.V = !1;
      this.Z = null;
      this.N = !1;
      this.L = this.j = this.B = null;
    },
    Fp0 = function () {
      var Z = g.QY();
      g.TA(v_, function (I) {
        V2p(I, Z);
      });
      g.xG(v_) || Nxp();
    },
    nn$ = function (Z) {
      var I = new g.k({ K: "div" });
      g.o3(I.element, !1);
      var d = new sWL(Z.player, I.element, lQ(Z));
      g.z(d, I);
      I.i5(Z.D.element);
      d.TC();
      return d;
    },
    hEg = function (Z) {
      var I = g.Ut(Z);
      Z = g.C2(Z);
      return new g.Ey(I.x, I.y, Z.width, Z.height);
    },
    qZi = function (Z, I) {
      var d, Y;
      if (
        (I =
          (d = I.getWatchNextResponse()) == null
            ? void 0
            : (Y = d.cards) == null
            ? void 0
            : Y.cardCollectionRenderer)
      )
        (Z.LS = !0),
          mhV(Z, I),
          I.headerText &&
            Z.CF &&
            ((d = g.Q1(I.headerText)),
            Z.player.Y("player_tooltip_data_title_killswitch")
              ? Z.CF.setAttribute("title", d)
              : Z.CF.setAttribute("data-tooltip-title", d));
    },
    uQ = function (Z) {
      return Z.baseUrl || null;
    },
    zr = function (Z) {
      Z.Z &&
        (Z.J5.hide(),
        g.aL(Z.Tm),
        g.KF(Z.context.S.getRootNode(), g.dP.IV_DRAWER_OPEN),
        (Z.Z = !1),
        Gr(Z.S),
        Z.j && Z.j.stop(),
        (Z.j = new g.uX(function () {
          Z.j7 && (Z.j7.focus(), (Z.j7 = null));
        }, 330)),
        Z.j.start());
    },
    SZV = function (Z) {
      return Z.player.getVideoData().IN ? "current" : Z.In ? "new" : "current";
    },
    AYp = function (Z, I, d, Y, T) {
      if (I.length != 2 || d.length != 2)
        throw Error("Start and end points must be 2D");
      k7.call(this, Z, I, d, Y, T);
    },
    k7 = function (Z, I, d, Y, T) {
      XN.call(this, I, d, Y, T);
      this.element = Z;
    },
    tw = function (Z, I) {
      return g.zG(g.Ft(Z, I), function (d) {
        return !!d;
      });
    },
    lQ = function (Z) {
      if (!Z.In) {
        var I = new Dhp(Z);
        g.z(Z, I);
        var d = new g.Vm(Z);
        g.z(Z, d);
        Z.In = new JYL(
          I,
          d,
          Z.player.C(),
          Z.player.getVideoData(),
          Z.logger,
          Z.player,
          Z.Qx
        );
      }
      return Z.In;
    },
    p1 = function (Z, I, d) {
      function Y() {
        f || (T++, T === I.length && (P.stop(), d && d()));
      }
      if (!I || I.length === 0 || $7(Z)) d && d();
      else {
        I = REg(Z, I);
        var T = 0,
          f = !1,
          P = new g.uX(
            function () {
              f = !0;
              d && d();
            },
            1e3,
            Z
          );
        P.start();
        for (Z = 0; Z < I.length; Z++) g.E1(I[Z], Y);
      }
    },
    Lpd = function (Z, I) {
      return Z.replace(/%5B[a-zA-Z_:]+%5D|\[[a-zA-Z_:]+\]/g, function (d) {
        var Y = unescape(d);
        Y = Y.substring(1, Y.length - 1);
        return I[Y] ? escape(I[Y]) : d;
      });
    },
    Uhd = function (Z, I, d, Y, T) {
      this.id = Z;
      this.type = I;
      this.style = d;
      this.data = T;
      this.action = Y || [];
    },
    yY$ = function (Z, I, d) {
      g.KF(I.element, "ytp-ce-element-hover");
      g.KF(I.element, "ytp-ce-force-expand");
      x7(Z, d.id, !1);
    },
    vnM = function (Z) {
      return Z === "annotation-editor" || Z === "live-dashboard";
    },
    zEL = function (Z) {
      if (!Z) return null;
      var I = K1(Z.type, lvV),
        d = K1(Z.trigger, uDp);
      Z = Z.url;
      Z = Array.isArray(Z) && Z.length ? Z[0] : Z;
      Z = C1(Z ? Z : null);
      return I ? new G9V(I, d, Z) : null;
    },
    k9g = function (Z) {
      Z.LS.push(g.iV("iv-teaser-shown", Z.xj, Z));
      Z.LS.push(g.iV("iv-teaser-hidden", Z.FJZ, Z));
      Z.LS.push(g.iV("iv-teaser-clicked", Z.nk, Z));
      Z.I0 = !0;
    },
    xhL = function (Z, I) {
      function d(P) {
        var O = Z.loadNumber;
        Z.B = null;
        Z.loaded &&
          Z.loadNumber === O &&
          Z.player.getVideoData().videoId === Y &&
          (P = g.pE(P) && P.responseXML ? P.responseXML : null) &&
          (Xtt(Z, P), g.xw(Z.player.getRootNode(), "iv-module-loaded"));
      }
      var Y = I.videoId;
      g.w0() && (d = t20(Z, d));
      var T = {
        format: "XML",
        onFinish: d,
        onError: function () {
          Z.B = null;
        },
        urlParams: {},
      };
      I.isPharma && (T.urlParams.pharma = "1");
      T.method = "POST";
      T.withCredentials = !0;
      var f = Z.player.C().mJ.get(Y);
      f &&
        (Math.random() <
          g.Q4(
            Z.player.C().experiments,
            "annotation_module_vast_cards_load_logging_fraction"
          ) &&
          g.uL(
            new g.Wj(
              "Unexpected call to loadVastInfoCards; VastInfoCard exists."
            )
          ),
        $h0(T, f));
      f = f && (f.Ky || f.a7);
      if (!I.SG || f)
        I.Tm
          ? (Math.random() <
              g.Q4(
                Z.player.C().experiments,
                "annotation_module_vast_cards_load_logging_fraction"
              ) &&
              g.uL(
                new g.Wj(
                  "Unexpected call to loadVastInfoCards; Attempting to load annotations via invideo URL."
                )
              ),
            ptW(Z, I.Tm, T))
          : ((Z.V = function () {
              if (!Z.X) Z.onVideoDataChange(T);
              var P = Z.player.getVideoData();
              (P == null ? 0 : g.tL(P)) && !Z.LS && qZi(Z, P);
            }),
            Z.player.addEventListener("videodatachange", Z.V));
    },
    CSd = function (Z, I) {
      Z.In.LM
        ? ((I = new XN([0, Z.D.scrollTop], [0, I.N7.offsetTop], 600, Kpg)),
          Z.context.Z.listen(I, "animate", function (d) {
            Z.D.scrollTop = d.y;
          }),
          Z.context.Z.listen(I, "finish", function (d) {
            Z.D.scrollTop = d.y;
          }),
          I.play())
        : (Z.In.o0(!0), (Z.D.scrollTop = I.N7.offsetTop), Z.In.o0(!1));
    },
    V2p = function (Z, I) {
      I < Z.startTime &&
        ((Z.endTime = I + Z.endTime - Z.startTime), (Z.startTime = I));
      Z.progress = (I - Z.startTime) / (Z.endTime - Z.startTime);
      Z.progress > 1 && (Z.progress = 1);
      Z.j = 1e3 / (I - Z.N);
      Z.N = I;
      EnW(Z, Z.progress);
      Z.progress == 1
        ? ((Z.L = 0), EF(Z), Z.onFinish(), Z.m7())
        : Z.isPlaying() && Z.y7();
    },
    bsi = function (Z, I, d) {
      p1(Z, I.clickUrls, d);
      (Z = g.vv()) && I.gSZ && g.Gy(Z, I.visualElement);
    },
    EnW = function (Z, I) {
      typeof Z.B === "function" && (I = Z.B(I));
      Z.coords = Array(Z.D.length);
      for (var d = 0; d < Z.D.length; d++)
        Z.coords[d] = (Z.V[d] - Z.D[d]) * I + Z.D[d];
    },
    Hs0 = function (Z, I) {
      this.merchant = Z;
      this.price = I;
    },
    bQ = function (Z, I, d) {
      for (var Y = -1, T = -1, f = 0; f < Z.length; f++) {
        if (Z[f].height === I || Z[f].width === d) return Z[f];
        ((Z[f].height || 0) < I || (Z[f].width || 0) < d) &&
        (Y < 0 ||
          (Z[Y].height || 0) < (Z[f].height || 0) ||
          (Z[Y].width || 0) < (Z[f].width || 0))
          ? (Y = f)
          : ((Z[f].height || 0) >= I || (Z[f].width || 0) >= d) &&
            (T < 0 ||
              (Z[T].height || 0) > (Z[f].height || 0) ||
              (Z[T].width || 0) > (Z[f].width || 0)) &&
            (T = f);
      }
      return Z[T >= 0 ? T : Y];
    },
    gnE = function (Z, I) {
      var d = I.cardId ? I.cardId : "cr:" + Z.V,
        Y = Z.S.C().experiments.CS(
          "enable_error_corrections_infocard_web_client"
        );
      if (!I.content && I.teaser.simpleCardTeaserRenderer && Y) {
        var T = I.teaser.simpleCardTeaserRenderer,
          f = I.icon ? I.icon.infoCardIconRenderer : null;
        if (
          T.channelAvatar &&
          T.channelAvatar.thumbnails &&
          T.channelAvatar.thumbnails.length > 0
        )
          var P = bQ(T.channelAvatar.thumbnails, 22, 22).url;
        I = {
          id: d,
          timestamp: Z.V,
          type: "simple",
          teaserText: g.Q1(T.message),
          teaserDurationMs: Number(I.cueRanges[0].teaserDurationMs),
          startMs: Number(I.cueRanges[0].startCardActiveMs),
          autoOpen: !!I.autoOpen,
          sessionData: {},
          sponsored: !1,
          OM: {},
          Rr: null,
          IK: T.trackingParams ? g.p0(T.trackingParams) : null,
          Pb: f && f.trackingParams ? g.p0(f.trackingParams) : null,
          imageUrl: "",
          displayDomain: null,
          showLinkIcon: !1,
          dA: null,
          title: "",
          customMessage: "",
          url: null,
          onClickCommand: T.onTapCommand || null,
          Cm: P,
        };
        H_(Z, I);
      } else {
        var O;
        if ((O = I.content) == null ? 0 : O.simpleCardContentRenderer) {
          if (!I.cueRanges.length) return;
          P = (T = I.content) == null ? void 0 : T.simpleCardContentRenderer;
          T = I.teaser.simpleCardTeaserRenderer;
          f = I.icon ? I.icon.infoCardIconRenderer : null;
          I = {
            id: d,
            timestamp: Z.V,
            type: "simple",
            teaserText: g.Q1(T.message),
            teaserDurationMs: Number(I.cueRanges[0].teaserDurationMs),
            startMs: Number(I.cueRanges[0].startCardActiveMs),
            autoOpen: !!I.autoOpen,
            sessionData: c_(Z, d, I, P),
            sponsored: !1,
            OM: gb(P, T, P.command),
            Rr: P.trackingParams ? g.p0(P.trackingParams) : null,
            IK: T.trackingParams ? g.p0(T.trackingParams) : null,
            Pb: f && f.trackingParams ? g.p0(f.trackingParams) : null,
            imageUrl: bQ(P.image.thumbnails, 290, 290).url,
            displayDomain: P.displayDomain ? g.Q1(P.displayDomain) : null,
            showLinkIcon: !!P.showLinkIcon,
            dA: null,
            title: P.title ? g.Q1(P.title) : "",
            customMessage: P.callToAction ? g.Q1(P.callToAction) : "",
            url: g.y(P.command, g.M0).url
              ? C1({
                  pause_on_navigation: !Z.context.videoData.isLivePlayback,
                  target: "new",
                  value: g.y(P.command, g.M0).url,
                })
              : null,
            onClickCommand: null,
          };
          H_(Z, I);
        } else {
          var a;
          if (
            (a = I.content) == null ? 0 : a.collaboratorInfoCardContentRenderer
          ) {
            if (!I.cueRanges.length) return;
            P =
              (f = I.content) == null
                ? void 0
                : f.collaboratorInfoCardContentRenderer;
            T = I.teaser.simpleCardTeaserRenderer;
            f = I.icon ? I.icon.infoCardIconRenderer : null;
            I = {
              id: d,
              timestamp: Z.V,
              type: "collaborator",
              teaserText: g.Q1(T.message),
              teaserDurationMs: Number(I.cueRanges[0].teaserDurationMs),
              startMs: Number(I.cueRanges[0].startCardActiveMs),
              autoOpen: !!I.autoOpen,
              sessionData: c_(Z, d, I, P),
              sponsored: !1,
              OM: gb(P, T, P.endpoint),
              Rr: P.trackingParams ? g.p0(P.trackingParams) : null,
              IK: T.trackingParams ? g.p0(T.trackingParams) : null,
              Pb: f && f.trackingParams ? g.p0(f.trackingParams) : null,
              channelId: g.y(P.endpoint, g.S9).browseId,
              customMessage: P.customText ? g.Q1(P.customText) : null,
              profileImageUrl: bQ(P.channelAvatar.thumbnails, 290, 290).url,
              title: P.channelName ? g.Q1(P.channelName) : "",
              metaInfo: [
                P.subscriberCountText ? g.Q1(P.subscriberCountText) : "",
              ],
              url: C1({
                pause_on_navigation: !Z.context.videoData.isLivePlayback,
                target: "new",
                value: g.y(P.endpoint, g.S9).canonicalBaseUrl
                  ? g.y(P.endpoint, g.S9).canonicalBaseUrl
                  : "/channel/" + g.y(P.endpoint, g.S9).browseId,
              }),
              onClickCommand: null,
            };
            H_(Z, I);
          } else {
            var W;
            if (
              (W = I.content) == null ? 0 : W.playlistInfoCardContentRenderer
            ) {
              if (!I.cueRanges.length) return;
              var e;
              P =
                (e = I.content) == null
                  ? void 0
                  : e.playlistInfoCardContentRenderer;
              T = I.teaser.simpleCardTeaserRenderer;
              f = I.icon ? I.icon.infoCardIconRenderer : null;
              I = {
                id: d,
                timestamp: Z.V,
                type: "playlist",
                teaserText: g.Q1(T.message),
                teaserDurationMs: Number(I.cueRanges[0].teaserDurationMs),
                startMs: Number(I.cueRanges[0].startCardActiveMs),
                autoOpen: !!I.autoOpen,
                sessionData: c_(Z, d, I, P),
                sponsored: !1,
                OM: gb(P, T, P.action),
                Rr: P.trackingParams ? g.p0(P.trackingParams) : null,
                IK: T.trackingParams ? g.p0(T.trackingParams) : null,
                Pb: f && f.trackingParams ? g.p0(f.trackingParams) : null,
                PV: bQ(P.playlistThumbnail.thumbnails, 258, 290).url,
                customMessage: P.customMessage ? g.Q1(P.customMessage) : null,
                playlistVideoCount: g.Q1(P.playlistVideoCount),
                title: P.playlistTitle ? g.Q1(P.playlistTitle) : "",
                metaInfo: [
                  P.channelName ? g.Q1(P.channelName) : "",
                  P.videoCountText ? g.Q1(P.videoCountText) : "",
                ],
                url: C1({
                  pause_on_navigation: !Z.context.videoData.isLivePlayback,
                  target: "new",
                  value: cY3(P.action),
                }),
                onClickCommand: null,
              };
              H_(Z, I);
            } else {
              var B;
              if (
                (B = I.content) == null ? 0 : B.videoInfoCardContentRenderer
              ) {
                if (!I.cueRanges.length) return;
                var w;
                P =
                  (w = I.content) == null
                    ? void 0
                    : w.videoInfoCardContentRenderer;
                T = I.teaser.simpleCardTeaserRenderer;
                f = I.icon ? I.icon.infoCardIconRenderer : null;
                I = {
                  id: d,
                  timestamp: Z.V,
                  type: "video",
                  teaserText: g.Q1(T.message),
                  teaserDurationMs: Number(I.cueRanges[0].teaserDurationMs),
                  startMs: Number(I.cueRanges[0].startCardActiveMs),
                  autoOpen: !!I.autoOpen,
                  sessionData: c_(Z, d, I, P),
                  sponsored: !1,
                  OM: gb(P, T, P.action),
                  Rr: P.trackingParams ? g.p0(P.trackingParams) : null,
                  IK: T.trackingParams ? g.p0(T.trackingParams) : null,
                  Pb: f && f.trackingParams ? g.p0(f.trackingParams) : null,
                  PV: bQ(P.videoThumbnail.thumbnails, 258, 290).url,
                  videoDuration: P.lengthString ? g.Q1(P.lengthString) : null,
                  customMessage: P.customMessage ? g.Q1(P.customMessage) : null,
                  title: P.videoTitle ? g.Q1(P.videoTitle) : "",
                  metaInfo: [
                    P.channelName ? g.Q1(P.channelName) : "",
                    P.viewCountText ? g.Q1(P.viewCountText) : "",
                  ],
                  isLiveNow: !!P.badge,
                  url: C1({
                    pause_on_navigation: !Z.context.videoData.isLivePlayback,
                    target: "new",
                    value: cY3(P.action),
                  }),
                  onClickCommand: null,
                };
                H_(Z, I);
              }
            }
          }
        }
      }
      Z.V++;
    },
    cY3 = function (Z) {
      var I;
      return ((I = g.y(Z, g.M0)) == null ? 0 : I.url)
        ? g.y(Z, g.M0).url
        : (Z = g.y(Z, g.CI)) && Z.videoId
        ? ((I = "/watch?v=" + Z.videoId),
          Z.playlistId && (I += "&list=" + Z.playlistId),
          Z.index && (I += "&index=" + Z.index),
          Z.startTimeSeconds && (I += "&t=" + Z.startTimeSeconds),
          I)
        : null;
    },
    rYu = function (Z) {
      var I = Z.annotation.data;
      if (Z.annotation.style === "cta") var d = 6;
      else if (
        Z.annotation.style === "video" ||
        Z.annotation.style === "playlist"
      )
        d = 7;
      Z.j = I.collapsedelay_ms || Z.j;
      var Y = ["iv-promo", "iv-promo-inactive"];
      Z.gK().setAttribute("aria-hidden", "true");
      Z.gK().setAttribute("aria-label", "Promotion");
      Z.gK().tabIndex = 0;
      var T = Z.annotation.VI(),
        f = I.image_url;
      if (f) {
        var P = Z.createElement({
          K: "div",
          zm: ["iv-promo-img", "iv-click-target"],
        });
        f = Z.createElement({ K: "img", J: { src: f, "aria-hidden": "true" } });
        P.appendChild(f);
        I.video_duration && !I.is_live
          ? ((f = Z.createElement({
              K: "span",
              T: "iv-promo-video-duration",
              Z1: I.video_duration,
            })),
            P.appendChild(f))
          : I.playlist_length &&
            ((f = Z.createElement({
              K: "span",
              T: "iv-promo-playlist-length",
              Z1: I.playlist_length.toString(),
            })),
            P.appendChild(f));
        T && M4(Z, P, T, Z.annotation.id, I.session_data, void 0, d);
      }
      T
        ? ((f = Z.createElement({ K: "a", T: "iv-promo-txt" })),
          g.M3(f, rb(T)),
          (Z.L = f))
        : (Z.L = Z.createElement({ K: "div", T: "iv-promo-txt" }));
      switch (Z.annotation.style) {
        case "cta":
        case "website":
          var O = Z.createElement({
            K: "p",
            G: [{ K: "strong", Z1: I.text_line_1 }],
          });
          var a = Z.createElement({
            K: "p",
            G: [{ K: "span", T: "iv-promo-link", Z1: I.text_line_2 }],
          });
          if ((f = I.text_line_3)) {
            Y.push("iv-promo-website-card-cta-redesign");
            var W = Z.createElement({
              K: "button",
              zm: ["iv-promo-round-expand-icon", "ytp-button"],
            });
            f = Z.createElement({
              K: "button",
              zm: ["iv-button", "iv-promo-button"],
              G: [{ K: "span", T: "iv-button-content", Z1: f }],
            });
            var e = Z.createElement({
              K: "div",
              T: "iv-promo-button-container",
            });
            e.appendChild(f);
            T && M4(Z, Z.gK(), T, Z.annotation.id, I.session_data, void 0, d);
          }
          g.xw(Z.L, "iv-click-target");
          T && M4(Z, Z.L, T, Z.annotation.id, I.session_data, void 0, d);
          break;
        case "playlist":
        case "video":
          (O = Z.createElement({
            K: "p",
            G: [{ K: "span", Z1: I.text_line_1 }],
          })),
            (a = Z.createElement({
              K: "p",
              G: [{ K: "strong", Z1: I.text_line_2 }],
            })),
            I.is_live &&
              ((O = a),
              (a = Z.createElement({
                K: "span",
                zm: ["yt-badge", "iv-promo-badge-live"],
                Z1: "LIVE NOW",
              }))),
            g.xw(Z.L, "iv-click-target"),
            T && M4(Z, Z.L, T, Z.annotation.id, I.session_data, void 0, d),
            Y.push("iv-promo-video");
      }
      O && Z.L.appendChild(O);
      a && Z.L.appendChild(a);
      Z.V.appendChild(Z.L);
      e && Z.V.appendChild(e);
      d = Z.createElement({ K: "div", T: "iv-promo-actions" });
      Z.D = Z.createElement({
        K: "button",
        zm: ["iv-promo-expand", "ytp-button"],
      });
      Z.D.title = "Expand";
      Z.context.L.listen(Z.D, "click", function (B) {
        M2g(Z, 5e3, B);
      });
      d.appendChild(Z.D);
      g.o3(Z.D, !1);
      Z.context.L.listen(Z.gK(), "mouseover", Z.Yn, Z);
      Z.context.L.listen(Z.gK(), "mouseout", Z.QF, Z);
      Z.context.L.listen(Z.gK(), "touchend", function (B) {
        M2g(Z, 5e3, B);
      });
      Z.Z = Z.createElement({
        K: "button",
        zm: ["iv-promo-close", "ytp-button"],
      });
      Z.Z.title = "Close";
      Z.context.L.listen(
        Z.Z,
        "click",
        Z.annotation.style === "cta" && I.text_line_3 ? Z.Bc : Z.xn,
        Z
      );
      d.appendChild(Z.Z);
      g.xl(Z.gK(), Y);
      P && (g.ta(Z.gK(), P), W && P.appendChild(W));
      g.ta(Z.gK(), Z.V);
      g.ta(Z.gK(), d);
    },
    mhV = function (Z, I) {
      var d = !1;
      Z.L || ((Z.L = nn$(Z)), g.z(Z, Z.L));
      for (var Y = g.t(I.cards || []), T = Y.next(); !T.done; T = Y.next())
        (T = T.value), T.cardRenderer && (gnE(Z.L, T.cardRenderer), (d = !0));
      if (d) {
        var f;
        ((f = Z.player.getVideoData()) != null && g.tL(f)) ||
          ((d = Z.L),
          (Y = I.headerText ? g.Q1(I.headerText) : ""),
          g.UC(d.UZ, Y),
          d.B &&
            (d.S.Y("player_tooltip_data_title_killswitch")
              ? d.B.setAttribute("title", Y)
              : d.B.setAttribute("data-tooltip-title", Y)),
          d.context.videoData.eventId &&
            (d.eventId = d.context.videoData.eventId),
          (d.fS = I.trackingParams ? g.p0(I.trackingParams) : null),
          (d.X = I.closeButton.infoCardIconRenderer.trackingParams
            ? g.p0(I.closeButton.infoCardIconRenderer.trackingParams)
            : null),
          (d.Pb = I.icon.infoCardIconRenderer.trackingParams
            ? g.p0(I.icon.infoCardIconRenderer.trackingParams)
            : null),
          Z.ut());
        Gr(Z.player);
      }
    },
    K1 = function (Z, I, d) {
      for (var Y in I) if (I[Y] === Z) return Z;
      return d;
    },
    Z5 = function (Z, I, d) {
      if (!Z.Z) {
        Z.J5.show();
        Z.w4 = new g.uX(function () {
          g.xw(Z.context.S.getRootNode(), g.dP.IV_DRAWER_OPEN);
        }, 0);
        Z.w4.start();
        Z.Tm.W(Z.D, "mousewheel", function (P) {
          Z.Bj.start();
          P.preventDefault();
          P = P || window.event;
          var O = 0;
          P.type == "MozMousePixelScroll"
            ? (O = 0 == (P.axis == P.HORIZONTAL_AXIS) ? P.detail : 0)
            : window.opera
            ? (O = P.detail)
            : (O =
                P.wheelDelta % 120 == 0
                  ? "WebkitTransform" in document.documentElement.style
                    ? window.chrome && navigator.platform.indexOf("Mac") == 0
                      ? P.wheelDeltaY / -30
                      : P.wheelDeltaY / -1.2
                    : P.wheelDelta / -1.6
                  : P.wheelDeltaY / -3);
          if ((P = O)) Z.D.scrollTop += P;
        });
        Z.Z = !0;
        var Y = g.vv();
        Y && Z.fS && Z.X && g.xs(Y, [Z.fS, Z.X]);
        I = { TRIGGER_TYPE: I };
        for (var T = g.t(Z.cards), f = T.next(); !f.done; f = T.next())
          (f = f.value),
            f.NB || ((f.NB = !0), Z3g(Z.context.logger, f.qI.OM.B9, I)),
            Y && g.xs(Y, [f.qI.Rr]);
        Gr(Z.S);
        d &&
          ((Z.j = new g.uX(function () {
            Z.j7 = Z.B;
            Z.b5.focus();
          }, 330)),
          Z.j.start());
      }
    },
    IT = function (Z, I) {
      var d = g.a8(I),
        Y = d ? I : arguments;
      for (d = d ? 0 : 1; d < Y.length; d++) {
        if (Z == null) return;
        Z = Z[Y[d]];
      }
      return Z;
    },
    REg = function (Z, I) {
      var d = Z.player.getVideoData().clientPlaybackNonce;
      Z = Z.player.getCurrentTime().toFixed(2);
      d = { CPN: d, AD_CPN: d, MT: Z };
      Z = [];
      for (var Y = 0; Y < I.length; Y++) Z.push(Lpd(I[Y], d));
      return Z;
    },
    INg = function (Z) {
      return Z ? { style: "background-image: url(" + Z + ")" } : {};
    },
    Xtt = function (Z, I) {
      var d = !1,
        Y = I.getElementsByTagName("annotations");
      if (Y && !(Y.length < 1) && (Y = Y[0].getAttribute("itct"))) {
        var T = g.vv();
        if (T) {
          var f = g.lg();
          f && g.t6(g.S3r)(void 0, T, f, [g.p0(Y)]);
        }
      }
      I = I.getElementsByTagName("annotation");
      for (Y = 0; Y < I.length; Y++) {
        f = wtL(Z, I[Y]);
        T = null;
        try {
          if (f) {
            var P = f.id,
              O = /.+/;
            var a =
              typeof P === "string" && O != null && P != null && P.match(O)
                ? P
                : "";
            var W = K1(f.type, dTp),
              e = K1(f.style, o1d),
              B = YTt(f.data),
              w = B.length !== 0 ? JSON.parse(B) : {};
            var V = f.action;
            f = zEL;
            if (V == null) var N = null;
            else if (g.a8(V)) {
              O = [];
              for (var q = g.t(V), A = q.next(); !A.done; A = q.next()) {
                var F = f(A.value);
                F && O.push(F);
              }
              N = O;
            } else {
              var J = f(V);
              N = J ? [J] : [];
            }
            T = a && W ? new Uhd(a, W, e, N, w) : null;
          } else T = null;
        } catch (Id) {}
        if (T)
          if (T.type === "branding" || T.type === "promotion") {
            f = Z;
            O = T;
            var v = jId(f),
              l = null;
            switch (O.type) {
              case "branding":
                if (f.player.C().o4) break;
                f.player.Y("web_player_overlay_positioned_layout")
                  ? (v.setAttribute("data-overlay-order", "11"),
                    f.player.oB(v, 4, !0))
                  : f.D.element.appendChild(v);
                l = new y5(v, lQ(f), O);
                break;
              case "promotion":
                g.iS(f.player, v, 4), (l = new TZd(v, lQ(f), O));
            }
            l && l.TC();
            if ((f = l)) g.z(Z, f), (Z.j[T.id] = f);
          } else if (T.type === "card" || T.type === "drawer") {
            Z.L || ((Z.L = nn$(Z)), g.z(Z, Z.L));
            if (T.type === "card") {
              v = Z.L;
              var X = (d = T) && d.data && d.data.card_type;
              T = d.data;
              if (X)
                switch (
                  ((f = T.tracking || {}),
                  (f = {
                    B9: f.impression,
                    click: f.click,
                    close: f.close,
                    iJ: f.teaser_impression,
                    D3: f.teaser_click,
                  }),
                  (O = T.tracking_params || {}),
                  (l = null),
                  X)
                ) {
                  case "collaborator":
                    d = {
                      id: d.id,
                      timestamp: T.timestamp || 0,
                      type: T.card_type,
                      teaserText: T.teaser_text,
                      teaserDurationMs: T.teaser_duration_ms,
                      startMs: T.start_ms,
                      autoOpen: T.auto_open || !1,
                      sessionData: T.session_data || {},
                      sponsored: T.sponsored || !1,
                      OM: f,
                      Rr: O.card ? g.p0(O.card) : null,
                      IK: O.teaser ? g.p0(O.teaser) : null,
                      Pb: O.icon ? g.p0(O.icon) : null,
                      channelId: T.channel_id,
                      customMessage: T.custom_message ? T.custom_message : null,
                      profileImageUrl: T.image_url,
                      title: T.title,
                      metaInfo: T.meta_info,
                      url: C1({
                        pause_on_navigation: T.pause_on_navigation,
                        target: T.target || "new",
                        value: T.url,
                      }),
                      onClickCommand: null,
                    };
                    H_(v, d);
                    break;
                  case "playlist":
                    d = {
                      id: d.id,
                      timestamp: T.timestamp || 0,
                      type: T.card_type,
                      teaserText: T.teaser_text,
                      teaserDurationMs: T.teaser_duration_ms,
                      startMs: T.start_ms,
                      autoOpen: T.auto_open || !1,
                      sessionData: T.session_data || {},
                      sponsored: T.sponsored || !1,
                      OM: f,
                      Rr: O.card ? g.p0(O.card) : null,
                      IK: O.teaser ? g.p0(O.teaser) : null,
                      Pb: O.icon ? g.p0(O.icon) : null,
                      PV: T.image_url,
                      playlistVideoCount: T.playlist_video_count,
                      customMessage: T.custom_message ? T.custom_message : null,
                      title: T.title,
                      metaInfo: T.meta_info,
                      url: C1({
                        pause_on_navigation: T.pause_on_navigation,
                        target: T.target || "new",
                        value: T.url,
                      }),
                      onClickCommand: null,
                    };
                    H_(v, d);
                    break;
                  case "productListing":
                    T.signin_url &&
                      (l = C1({ target: "current", value: T.signin_url }));
                    X = [];
                    for (var H = T.offers || [], x = 0; x < H.length; x++)
                      X.push(new Hs0(g.Fp(H[x].merchant), g.Fp(H[x].price)));
                    d = {
                      id: d.id,
                      timestamp: T.timestamp || 0,
                      type: T.card_type,
                      teaserText: T.teaser_text,
                      teaserDurationMs: T.teaser_duration_ms,
                      startMs: T.start_ms,
                      autoOpen: T.auto_open || !1,
                      sessionData: T.session_data || {},
                      sponsored: T.sponsored || !1,
                      OM: f,
                      Rr: O.card ? g.p0(O.card) : null,
                      IK: O.teaser ? g.p0(O.teaser) : null,
                      Pb: O.icon ? g.p0(O.icon) : null,
                      imageUrl: T.image_url,
                      displayDomain: T.display_domain ? T.display_domain : null,
                      showLinkIcon: !!T.show_link_icon,
                      dA: T.button_icon_url ? T.button_icon_url : null,
                      title: T.title,
                      customMessage: T.custom_message ? T.custom_message : null,
                      url: C1({
                        pause_on_navigation: T.pause_on_navigation,
                        target: T.target || "new",
                        value: T.url,
                      }),
                      KPZ: l,
                      NDJ: T.signin_title ? T.signin_title : void 0,
                      M8Z: T.signin_message ? T.signin_message : void 0,
                      offers: X,
                      onClickCommand: null,
                    };
                    H_(v, d);
                    break;
                  case "simple":
                    d = {
                      id: d.id,
                      timestamp: T.timestamp || 0,
                      type: T.card_type,
                      teaserText: T.teaser_text,
                      teaserDurationMs: T.teaser_duration_ms,
                      startMs: T.start_ms,
                      autoOpen: T.auto_open || !1,
                      sessionData: T.session_data || {},
                      sponsored: T.sponsored || !1,
                      OM: f,
                      Rr: O.card ? g.p0(O.card) : null,
                      IK: O.teaser ? g.p0(O.teaser) : null,
                      Pb: O.icon ? g.p0(O.icon) : null,
                      imageUrl: T.image_url,
                      displayDomain: T.display_domain ? T.display_domain : null,
                      showLinkIcon: !!T.show_link_icon,
                      dA: T.button_icon_url ? T.button_icon_url : null,
                      title: T.title,
                      customMessage: T.custom_message ? T.custom_message : null,
                      url: C1({
                        pause_on_navigation: T.pause_on_navigation,
                        target: T.target || "new",
                        value: T.url,
                      }),
                      onClickCommand: null,
                    };
                    H_(v, d);
                    break;
                  case "video":
                    (d = {
                      id: d.id,
                      timestamp: T.timestamp || 0,
                      type: T.card_type,
                      teaserText: T.teaser_text,
                      teaserDurationMs: T.teaser_duration_ms,
                      startMs: T.start_ms,
                      autoOpen: T.auto_open || !1,
                      sessionData: T.session_data || {},
                      sponsored: T.sponsored || !1,
                      OM: f,
                      Rr: O.card ? g.p0(O.card) : null,
                      IK: O.teaser ? g.p0(O.teaser) : null,
                      Pb: O.icon ? g.p0(O.icon) : null,
                      PV: T.image_url,
                      videoDuration: T.video_duration || null,
                      customMessage: T.custom_message ? T.custom_message : null,
                      title: T.title,
                      metaInfo: T.meta_info,
                      isLiveNow: !!T.is_live_now,
                      url: C1({
                        pause_on_navigation: T.pause_on_navigation,
                        target: T.target || "new",
                        value: T.url,
                      }),
                      onClickCommand: null,
                    }),
                      H_(v, d);
                }
            } else i3E(Z.L, T);
            d = !0;
          }
      }
      d && (Gr(Z.player), Z.ut());
    },
    Gr = function (Z) {
      Z.publish("cardstatechange", Z.Ss() && Z.sy() ? 1 : 0);
    },
    fNW = function (Z, I) {
      var d;
      return I.onClickCommand &&
        ((d = g.y(I.onClickCommand, g.xpV)) == null ? void 0 : d.targetId) ===
          "engagement-panel-error-corrections"
        ? ((Z.kS = I), !0)
        : !1;
    },
    C1 = function (Z) {
      if (!Z) return null;
      var I = g.mQ(YTt(Z.value));
      I = g.OZ(I);
      if (!I) return null;
      var d = K1(Z.target, P0i, "current");
      if (d == null) Z = null;
      else {
        var Y = Z.show_link_icon;
        Z = new QIg(
          I,
          d,
          Y === "true" || Y === "false" ? Y === "true" : !0,
          Z.pause_on_navigation != null ? Z.pause_on_navigation : !0
        );
      }
      return Z;
    },
    gb = function (Z, I, d) {
      return {
        B9: (Z.impressionLoggingUrlsV2s || []).map(function (Y) {
          return Y.baseUrl || "";
        }),
        click: (d.loggingUrls || []).map(function (Y) {
          return Y.baseUrl || "";
        }),
        close: (I.dismissLoggingUrlsV2s || []).map(function (Y) {
          return Y.baseUrl || "";
        }),
        iJ: (I.impressionLoggingUrlsV2s || []).map(function (Y) {
          return Y.baseUrl || "";
        }),
        D3: (I.clickLoggingUrlsV2s || []).map(function (Y) {
          return Y.baseUrl || "";
        }),
      };
    },
    O3M = function (Z) {
      var I;
      (I = Z) &&
        !(I =
          Z.length > 1
            ? Z.charAt(0) === "/" && Z.charAt(1) !== "/"
            : Z === "/") &&
        ((I = Z.replace(/^(https?:)?\/\//, "").split("/", 1)),
        (I =
          !I || I.length < 1 || !I[0]
            ? []
            : I[0].toLowerCase().split(".").reverse()),
        (I =
          (I[0] === "com" && I[1] === "youtube") ||
          (I[0] === "be" && I[1] === "youtu")));
      return I ? Z.indexOf("/redirect?") === -1 : !1;
    },
    dY = function (Z, I) {
      Z = "background-image: url(" + Z + ");";
      var d = [];
      I && d.push(I);
      return { K: "div", T: "iv-card-image", J: { style: Z }, G: d };
    },
    aNE = function (Z) {
      g.NI.call(this, Z);
      this.N = this.endscreen = null;
      this.D = {};
      this.j = {};
      this.B = this.Z = null;
      this.X = [];
      this.L = null;
      this.LS = !0;
      this.V = 0;
      Z = Z.C();
      this.In = g.bZ(Z) || g.Ul(Z);
      this.events = new g.De(this);
      g.z(this, this.events);
      this.events.W(
        this.player,
        g.E2("creatorendscreen"),
        this.onCueRangeEnter
      );
      this.events.W(this.player, g.bx("creatorendscreen"), this.onCueRangeExit);
      this.events.W(this.player, "resize", this.CM);
      this.events.W(window, "focus", this.Me7);
      this.load();
      var I = g.vX("STYLE");
      (g.Xr("HEAD")[0] || document.body).appendChild(I);
      this.addOnDisposeCallback(function () {
        g.r2(I);
      });
      I.sheet &&
        (I.sheet.insertRule(
          ".ytp-ce-playlist-icon {background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAASBAMAAACk4JNkAAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAAIVBMVEVMaXGzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7P///91E4wTAAAACXRSTlMArBbpVOtYrReN+x2FAAAAAWJLR0QKaND0VgAAACFJREFUCNdjYCAWzIQAFBaZ6hgVYLKcJnBWGEyWvYGASwCXtBf7m4i3CQAAAABJRU5ErkJggg==) no-repeat center;background-size:18px;width:18px;height:18px}",
          0
        ),
        I.sheet.insertRule(
          ".ytp-ce-size-853 .ytp-ce-playlist-icon, .ytp-ce-size-1280 .ytp-ce-playlist-icon, .ytp-ce-size-1920 .ytp-ce-playlist-icon {background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYBAMAAAASWSDLAAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAAJ1BMVEVMaXGzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7P///9RfzIKAAAAC3RSTlMAvDeyLvxYtDK9Ogx4T1QAAAABYktHRAyBs1FjAAAAK0lEQVQY02NgoBjshgO8HJoYwKiAMGAD92YHJM7uMCTO9gaEHs4FlPuZAQC8Fj8x/xHjxwAAAABJRU5ErkJggg==) no-repeat center;background-size:24px;width:24px;height:24px}",
          0
        ));
    },
    wwg = function (Z) {
      g.NI.call(this, Z);
      var I = this;
      this.LS = this.X = !1;
      this.loadNumber = 0;
      this.j = {};
      this.logger = new WQ$(this.player);
      this.N = new g.De(this);
      this.B = this.V = null;
      this.events = new g.De(this);
      this.CF = this.In = this.L = null;
      this.kS = [];
      g.z(this, this.N);
      this.N.W(this.player, "onVideoAreaChange", function () {
        I.publish("onVideoAreaChange");
      });
      this.N.W(this.player, "onHideControls", function () {
        I.publish("onHideControls");
      });
      this.N.W(this.player, "onShowControls", function () {
        I.publish("onShowControls");
      });
      this.N.W(this.player, "resize", function (f) {
        I.publish("resize", f);
      });
      this.N.W(this.player, "presentingplayerstatechange", function (f) {
        I.publish("presentingplayerstatechange", f);
      });
      this.subscribe("presentingplayerstatechange", this.BI, this);
      this.subscribe("resize", this.ut, this);
      this.player.C().mJ.subscribe("vast_info_card_add", this.uA, this);
      g.z(this, this.events);
      this.Ns = this.createElement({ K: "div", T: "video-custom-annotations" });
      this.D = new g.k({
        K: "div",
        zm: ["ytp-player-content", "ytp-iv-player-content"],
      });
      g.z(this, this.D);
      g.iS(this.player, this.D.element, 4);
      this.D.hide();
      this.Z = new g.k({ K: "div", zm: ["ytp-iv-video-content"] });
      g.z(this, this.Z);
      Z = this.createElement({ K: "div", T: "video-annotations" });
      Z.appendChild(this.Ns);
      this.Z.element.appendChild(Z);
      this.PT() && this.load();
      var d = this.createElement({ K: "style" });
      (g.Xr("HEAD")[0] || document.body).appendChild(d);
      this.addOnDisposeCallback(function () {
        g.r2(d);
      });
      if ((Z = d.sheet)) {
        for (var Y = g.t(eT0), T = Y.next(); !T.done; T = Y.next())
          Z.insertRule(T.value, 0);
        Y = g.t(BZ0);
        for (T = Y.next(); !T.done; T = Y.next()) Z.insertRule(T.value, 0);
      }
    },
    VG0 = function (Z) {
      if (Z.L) return Z.L.qI.type === "productListing";
      if (Z.S.Y("enable_wn_infocards")) {
        var I;
        return (
          !((I = Z.cards) == null || !I.length) &&
          g.a_(Z.cards, function (d) {
            return d.qI.type === "productListing";
          })
        );
      }
      return g.a_(Z.cards, function (d) {
        return d.qI.type === "productListing";
      });
    },
    WQ$ = function (Z) {
      this.S = Z;
    },
    NZg = function (Z, I) {
      return I ? I : O3M(Z) ? "current" : "new";
    },
    sIM = function (Z, I) {
      var d = d === void 0 ? 0 : d;
      var Y = hEg(I).width;
      g.HQ(I, Y);
      d = new AYp(I, [Y, I.offsetTop], [Y - Y - d, I.offsetTop], 200, FQL);
      g.z(Z, d);
      Z.context.Z.listen(d, "begin", function () {
        g.o3(I, !0);
      });
      d.play();
    },
    n1E = function (Z) {
      g.xl(Z.gK(), [g.dP.STOP_EVENT_PROPAGATION, "iv-drawer-manager"]);
      g.iS(Z.S, Z.N, 5);
      Z.I7();
      Z.B = g.hi("ytp-cards-button", Z.S.getRootNode());
      Z.b5 = g.hi("iv-drawer-close-button", Z.N);
      Z.isInitialized = !0;
    },
    x7 = function (Z, I, d) {
      Z.Z && (d ? Z.B.show() : Z.B.hide());
      for (var Y = g.t(Object.keys(Z.D)), T = Y.next(); !T.done; T = Y.next())
        (T = T.value),
          T !== I && g.zL(Z.D[T].element, "ytp-ce-element-shadow-show", d);
    },
    Kpg = function (Z) {
      return 3 * Z * Z - 2 * Z * Z * Z;
    },
    jId = function (Z) {
      Z = Z.createElement({
        K: "div",
        zm: ["annotation", "annotation-type-custom"],
      });
      g.o3(Z, !1);
      return Z;
    },
    ptW = function (Z, I, d) {
      Z.X = !0;
      Z.B = g.kk(I, d);
    },
    hTg = function (Z, I, d) {
      function Y(TB) {
        if (!TB) return null;
        var dD = TB.simpleText;
        return dD
          ? dD
          : TB.runs
          ? g
              .Ft(TB.runs, function (Qu) {
                return Qu.text;
              })
              .join("")
          : null;
      }
      function T(TB) {
        if (TB) {
          var dD = [],
            Qu = TB.videoId;
          Qu && dD.push("v=" + Qu);
          (Qu = TB.playlistId) && dD.push("list=" + Qu);
          (TB = TB.startTimeSeconds) && dD.push("t=" + TB);
          return "/watch?" + dD.join("&");
        }
      }
      function f(TB) {
        var dD = TB.hovercardButton;
        if (!dD) return null;
        dD = dD.subscribeButtonRenderer;
        if (!dD) return null;
        var Qu = Y(dD.unsubscribedButtonText),
          Zr = Y(dD.subscribedButtonText);
        if (dD.subscribed) {
          var sJ = Y(dD.subscriberCountWithUnsubscribeText);
          var bL = Y(dD.subscriberCountText);
        } else
          (sJ = Y(dD.subscriberCountText)),
            (bL = Y(dD.subscriberCountWithSubscribeText));
        var TL = null;
        if (TB.signinEndpoint) {
          TL = IT(TB, "signinEndpoint", "webNavigationEndpointData", "url");
          if (!TL) {
            var jt, yu;
            TL =
              (yu = g.y(
                (jt = dD.signInEndpoint) == null ? void 0 : jt.commandMetadata,
                g.hq
              )) == null
                ? void 0
                : yu.url;
          }
          if (!TL) return null;
        }
        return Qu && (Zr || TL)
          ? {
              subscribed: dD.subscribed,
              subscribeText: Qu,
              subscribeCount: sJ,
              unsubscribeText: Zr,
              unsubscribeCount: bL,
              enabled: dD.enabled,
              signinUrl: TL,
              classic: TB.useClassicSubscribeButton,
            }
          : null;
      }
      I = I.endscreenElementRenderer;
      if (!I) return null;
      var P = I.style,
        O = I.endpoint || {},
        a = null,
        W = null,
        e = !1,
        B = null,
        w = null,
        V = null,
        N = null,
        q = !1,
        A = null,
        F = null,
        J = null,
        v = null,
        l = null,
        X = null;
      if (P === "VIDEO")
        g.y(O, g.M0)
          ? (a = g.y(O, g.M0).url)
          : ((X = g.y(O, g.CI)), (a = T(X))),
          (W = !1),
          (B = Z),
          I.thumbnailOverlays
            ? ((e = I.thumbnailOverlays[0].thumbnailOverlayTimeStatusRenderer),
              (w = Y(e.text)),
              (e = e.style === "LIVE"))
            : (w = Y(I.videoDuration));
      else if (P === "PLAYLIST")
        g.y(O, g.M0)
          ? (a = g.y(O, g.M0).url)
          : ((X = g.y(O, g.CI)), (a = T(X))),
          (W = !1),
          (B = Z),
          (V = Y(I.playlistLength));
      else if (P === "CHANNEL") {
        if ((q = IT(O, "browseEndpoint", "browseId")))
          (N = q), (a = "/channel/" + N);
        W = !1;
        B = "new";
        (q = !!I.isSubscribe) ? (A = f(I)) : (F = Y(I.subscribersText));
      } else
        P === "WEBSITE"
          ? ((J = IT(O, "urlEndpoint", "url")) && (a = J),
            (W = !0),
            (B = "new"),
            (J = I.icon.thumbnails[0].url))
          : P === "CREATOR_MERCHANDISE" &&
            (I.productPrice && (v = Y(I.productPrice)),
            I.additionalFeesText && (l = Y(I.additionalFeesText)),
            (W = IT(O, "urlEndpoint", "url")) && (a = W),
            (W = !0),
            (B = "new"));
      Z = IT(I, "title", "accessibility", "accessibilityData", "label");
      var H = I.endpoint ? I.endpoint.clickTrackingParams : null,
        x = "";
      if (I.metadata) {
        var Id = Y(I.metadata);
        Id && (x = Id);
      }
      return {
        id: "element-" + d,
        type: P,
        title: Y(I.title),
        metadata: x,
        callToAction: Y(I.callToAction),
        qv: I.image,
        iconUrl: J,
        left: Number(I.left),
        width: Number(I.width),
        top: Number(I.top),
        aspectRatio: Number(I.aspectRatio),
        startMs: Math.floor(Number(I.startMs)),
        endMs: Math.floor(Number(I.endMs)),
        videoDuration: w,
        iX: e,
        playlistLength: V,
        channelId: N,
        subscribeButton: A,
        subscribersText: F,
        isSubscribe: q,
        targetUrl: a || null,
        gSZ: W,
        sessionData: H ? { itct: H } : null,
        k95: B,
        wA: Z ? Z : null,
        isPlaceholder: I.isPlaceholder,
        impressionUrls: tw(I.impressionUrls || [], uQ),
        eX: tw(I.hovercardShowUrls || [], uQ),
        clickUrls: tw(O.loggingUrls || [], uQ),
        visualElement: g.p0(I.trackingParams),
        productPrice: v,
        additionalFeesText: l,
        watchEndpoint: X || null,
      };
    },
    mTv = function (Z) {
      if (!Z.customMessage) return "";
      var I = ["iv-card-action", "iv-card-primary-link"],
        d = {};
      Z.dA &&
        (I.push("iv-card-action-icon"),
        (d.style = "background-image: url(" + Z.dA + ");"));
      d.dir = g.h0(Z.customMessage);
      var Y = [{ K: "span", Z1: Z.customMessage }];
      Z.showLinkIcon &&
        (Y.push("\u00a0"), Y.push({ K: "span", T: "iv-card-link-icon" }));
      return { K: "div", zm: I, J: d, G: Y };
    },
    STu = function (Z) {
      var I = Z.player.getVideoData(),
        d = I.videoId;
      Z.N && Z.N.abort();
      d = {
        method: "POST",
        onFinish: function (T) {
          var f = (Z.N = null);
          T.status === 200 &&
            ((T = T.responseText),
            T.substring(0, 3) === ")]}" &&
              ((T = T.substring(3)),
              (f = JSON.parse(T)),
              (f = qTg(f, SZV(Z)))));
          oT(Z, f);
        },
        urlParams: { v: d },
        withCredentials: !0,
      };
      Z.In && (d.urlParams.ptype = "embedded");
      var Y = I.mO;
      Y && (d.postParams = { ad_tracking: Y });
      if ((I = g.c3n(I))) if (((I = g.mQ(I)), (I = g.OZ(I)))) Z.N = g.kk(I, d);
    },
    AXp = function (Z, I) {
      g.jD.call(this, Z);
      this.coords = I.coords;
      this.x = I.coords[0];
      this.y = I.coords[1];
      this.z = I.coords[2];
      this.duration = I.duration;
      this.progress = I.progress;
      this.fps = I.j;
      this.state = I.L;
    },
    FQL = function (Z) {
      return Math.pow(Z, 3);
    },
    YN = function (Z, I, d) {
      I
        ? typeof I === "string"
          ? (I = { class: I })
          : Array.isArray(I) && (I = { class: I.join(" ") })
        : (I = {});
      I.dir = g.h0(d);
      return { K: Z, J: I, Z1: d };
    },
    jc = function (Z, I) {
      Z = Z.player.C();
      if (I) {
        if (I.startsWith("//")) return Z.protocol + ":" + I;
        if (I.startsWith("/")) return g.WQ(Z) + I;
      } else return "";
      return I;
    },
    DTW = function (Z, I, d) {
      if (I.targetUrl && (!d || d.type !== "keypress" || d.keyCode === 13)) {
        for (var Y = d.target; Y && !g.MV(Y, "ytp-ce-element"); ) {
          g.MV(Y, "subscribe-label") && bsi(Z, I);
          if (g.MV(Y, "ytp-ce-channel-subscribe")) return;
          Y = Y.parentElement || null;
        }
        if (!Y || g.MV(Y, "ytp-ce-element-hover")) {
          d.preventDefault();
          d.stopPropagation();
          if ((Y = Z.D[I.id])) yY$(Z, Y, I), Y.element.blur();
          if (d.ctrlKey || d.metaKey || I.k95 === "new")
            bsi(Z, I),
              Z.player.sendVideoStatsEngageEvent(17, void 0),
              Z.player.pauseVideo(),
              (d = g.mQ(jc(Z, I.targetUrl))),
              (d = g.OZ(d)),
              g.tY(d, void 0, I.sessionData);
          else {
            var T = g.qN(Z.player.C()) || Z.player.getVideoData().IN,
              f = function () {
                var P = jc(Z, I.targetUrl),
                  O = I.sessionData,
                  a = I.watchEndpoint,
                  W = g.Wt(P);
                T && W && (W.v || W.list)
                  ? Z.player.LW(W.v, O, W.list, !1, void 0, a || void 0)
                  : g.XD(P, O);
              };
            bsi(Z, I, function () {
              Z.player.sendVideoStatsEngageEvent(17, f);
            });
          }
        }
      }
    },
    M2g = function (Z, I, d) {
      d.stopPropagation();
      JXg(Z);
      RT0(Z, I);
      Z.L.focus();
    },
    LQW = function (Z, I, d) {
      g.MV(I.element, "ytp-ce-element-hover") ||
        (d.type === "VIDEO" || d.type === "PLAYLIST"
          ? g.xw(I.element, "ytp-ce-element-hover")
          : Z.player.C().D
          ? new g.uX(function () {
              g.xw(I.element, "ytp-ce-element-hover");
            }, 200).start()
          : g.xw(I.element, "ytp-ce-element-hover"),
        p1(Z, d.eX),
        x7(Z, d.id, !0));
    },
    UTV = function (Z, I) {
      return g.Xe(Z.action, I);
    },
    Z3g = function (Z, I, d) {
      I &&
        (d
          ? T7(
              Z,
              I.map(function (Y) {
                return g.yg(Y, d);
              })
            )
          : T7(Z, I));
    },
    QIg = function (Z, I, d, Y) {
      this.value = Z;
      this.target = I;
      this.showLinkIcon = d;
      this.L = Y;
    },
    Dhp = function (Z) {
      g.p.call(this);
      this.D = Z || window;
      this.L = [];
    },
    Nxp = function () {
      i6 ||
        (i6 = new g.uX(function () {
          Fp0();
        }, 20));
      var Z = i6;
      Z.isActive() || Z.start();
    },
    t20 = function (Z, I) {
      return function () {
        var d = g.vj.apply(0, arguments);
        Z.OZ() ||
          Z.kS.push(
            g.Kl.AB(function () {
              I.apply(null, g.c(d));
            })
          );
      };
    },
    XN = function (Z, I, d, Y) {
      g.ev.call(this);
      if (!Array.isArray(Z) || !Array.isArray(I))
        throw Error("Start and end parameters must be arrays");
      if (Z.length != I.length)
        throw Error("Start and end points must be the same length");
      this.D = Z;
      this.V = I;
      this.duration = d;
      this.B = Y;
      this.coords = [];
      this.progress = this.j = 0;
      this.N = null;
    },
    H_ = function (Z, I) {
      if (!fNW(Z, I) || yXM(Z, I)) {
        var d = v1g(Z, I);
        if (d) {
          var Y = { qI: I, N7: d.element, NB: !1 };
          if (I.onClickCommand)
            Z.S.Y("web_infocards_teaser_show_logging_fix") &&
              (Z.I0 || k9g(Z),
              lNp(Z, I.id),
              (d = Z.findLastIndex(Y)),
              g.H4(Z.cards, d, 0, Y));
          else {
            Z.isInitialized || n1E(Z);
            lNp(Z, I.id);
            var T = Z.findLastIndex(Y);
            g.H4(Z.cards, T, 0, Y);
            d.i5(Z.D, T);
            Z.YN();
          }
          I.autoOpen
            ? Z.addCueRange(I.startMs, 0x8000000000000, I.id, function () {
                Z.Z ||
                  ((Z.L = Y),
                  f4(Z),
                  CSd(Z, Y),
                  Z5(Z, "YOUTUBE_DRAWER_AUTO_OPEN", !1));
              })
            : ((d = Z.context.S.getCurrentTime() * 1e3),
              d < 5e3 && d > I.startMs && uI0(Z, Y),
              Z.addCueRange(I.startMs, I.startMs + 1, I.id, function () {
                uI0(Z, Y);
              }),
              f4(Z));
        }
      }
    },
    Gz0 = function (Z) {
      if (!Z.metaInfo || Z.metaInfo.length === 0) return "";
      var I = [];
      Z = g.t(Z.metaInfo);
      for (var d = Z.next(); !d.done; d = Z.next())
        I.push(YN("li", "", d.value));
      return { K: "ul", T: "iv-card-meta-info", G: I };
    },
    YTt = function (Z) {
      return typeof Z === "string" ? Z : "";
    },
    PH = function (Z, I, d, Y) {
      if (Y) {
        I = g.t(I);
        for (var T = I.next(); !T.done; T = I.next())
          Z.L(T.value, Y, d.id, d.sessionData, d.OM.click, 5);
      }
    },
    UF = function (Z, I, d) {
      QW.call(this, Z, I);
      this.annotation = d;
      this.isActive = !1;
    },
    JXg = function (Z) {
      Z.B.stop();
      Z.isCollapsed &&
        (g.IN(Z.gK(), ["iv-promo-collapsed", "iv-promo-collapsed-no-delay"]),
        (Z.isCollapsed = !1),
        Z.L && Z.L.removeAttribute("aria-hidden"),
        g.o3(Z.D, !1),
        g.o3(Z.Z, !0));
    },
    zTd = function (Z) {
      Z.isCollapsed ||
        Z.X ||
        Z.N ||
        (g.xw(Z.gK(), "iv-promo-collapsed"), (Z.isCollapsed = !0), Z.B.start());
    },
    i3E = function (Z, I) {
      I = I.data;
      I.autoOpenMs &&
        Z.addCueRange(I.autoOpenMs, 0x8000000000000, "", function () {
          Z5(Z, "YOUTUBE_DRAWER_AUTO_OPEN");
        });
      I.autoCloseMs &&
        Z.addCueRange(I.autoCloseMs, 0x8000000000000, "", function () {
          zr(Z);
        });
      var d = I.headerText;
      g.UC(Z.UZ, d);
      Z.B &&
        (Z.S.Y("player_tooltip_data_title_killswitch")
          ? Z.B.setAttribute("title", d)
          : Z.B.setAttribute("data-tooltip-title", d));
      I.eventId && (Z.eventId = I.eventId);
      Z.fS = g.p0(I.trackingParams);
      Z.X = g.p0(I.closeTrackingParams);
      Z.Pb = g.p0(I.iconTrackingParams);
    },
    RT0 = function (Z, I) {
      Z.N ||
        (Z.N = g.hy(
          function () {
            kzg(this);
            zTd(this);
          },
          I,
          Z
        ));
    },
    Xwt = function (Z) {
      var I = Z.player.getVideoData();
      if (I.Tm) {
        var d = Z.player.C().mJ.get(I.videoId);
        if (d) {
          var Y = {
            format: "XML",
            urlParams: {},
            method: "POST",
            withCredentials: !0,
            onFinish: function (T, f, P) {
              T = Z.loadNumber;
              f = I.videoId;
              Z.loaded &&
                Z.loadNumber === T &&
                Z.player.getVideoData().videoId === f &&
                (P = g.pE(P) && P.responseXML ? P.responseXML : null) &&
                Xtt(Z, P);
            },
          };
          g.w0() && (Y.onFinish = t20(Z, Y.onFinish));
          Y.postParams = { ic_only: "1" };
          $h0(Y, d);
          Z.X = !0;
          g.kk(I.Tm, Y);
        }
      }
    },
    lNp = function (Z, I) {
      if ((I = tGi(Z, I)))
        I === Z.L && (Z.L = null),
          Z.S.removeCueRange(I.qI.id),
          g.r2(I.N7),
          g.s4(Z.cards, I),
          Z.YN(),
          f4(Z);
    },
    $TL = function (Z, I, d) {
      g.KF(Z.gK(), "iv-branding-active");
      Z.j = new g.uX(function () {
        g.o3(I, !1);
        Z.L || (d.style.width = g.Sd(0, !0));
      }, 250);
      Z.j.start();
      Z.N = !1;
    },
    oT = function (Z, I, d) {
      d = d === void 0 ? !0 : d;
      Z.player.jM("creatorendscreen");
      Z.Z && (Z.Z.dispose(), (Z.Z = null), Z.B.dispose(), (Z.B = null));
      for (var Y = g.t(Object.values(Z.D)), T = Y.next(); !T.done; T = Y.next())
        T.value.dispose();
      Z.D = {};
      Z.j = {};
      Z.X.length > 0 &&
        (Z.X.forEach(function (O) {
          O.dispose();
        }),
        (Z.X.length = 0));
      Z.L &&
        (g.KF(Z.L, "ytp-ce-element-show"),
        Z.L.setAttribute("aria-hidden", "true"));
      Z.V = 0;
      if ((Z.endscreen = I) && I.elements) {
        d && pwv(Z);
        d = [];
        Y = new g.S8(I.startMs, 0x7ffffffffffff, {
          id: "ytp-ce-in-endscreen",
          namespace: "creatorendscreen",
        });
        d.push(Y);
        Z.player.C().D ||
          ((Z.Z = new g.k({ K: "div", T: "ytp-ce-shadow" })),
          g.iS(Z.player, Z.Z.element, 4),
          (Z.B = new g.nt(Z.Z, 200)));
        for (Y = 0; Y < I.elements.length; ++Y) {
          T = I.elements[Y];
          var f = xTu(Z, T);
          if (f) {
            Z.D[T.id] = f;
            Z.j[T.id] = T;
            g.iS(Z.player, f.element, 4);
            var P = new g.S8(T.startMs, T.endMs, {
              id: "ytp-ce-element-" + T.id,
              namespace: "creatorendscreen",
            });
            d.push(P);
            KQW(Z, f, T);
          } else g.uL(new g.Wj("buildEndscreenElement null", T));
        }
        Z.player.eM(d);
        Z.CM();
      }
    },
    $7 = function (Z) {
      return Z.player.C().playerStyle === "creator-endscreen-editor";
    },
    C0p = function (Z) {
      var I = Z.annotation.data;
      "start_ms" in I &&
        "end_ms" in I &&
        Z.addCueRange(
          Number(I.start_ms),
          Number(I.end_ms),
          Z.annotation.id,
          function () {
            Z.show();
          },
          function () {
            Z.hide();
          }
        );
    },
    sWL = function (Z, I, d) {
      QW.call(this, I, d);
      var Y = this;
      this.S = Z;
      this.eventId = null;
      this.I0 = this.mJ = this.SK = this.Z = this.isInitialized = !1;
      this.cards = [];
      this.b5 = this.B = this.j7 = this.j = this.w4 = this.L = null;
      this.LS = [];
      this.kS = this.X = this.Pb = this.fS = null;
      this.V = 0;
      this.Bj = new g.uX(function () {}, d.U.MO ? 4e3 : 3e3);
      g.z(this, this.Bj);
      this.d4 = new g.uX(function () {});
      g.z(this, this.d4);
      this.Ns = new E1d(d, function (T, f, P, O, a, W) {
        M4(Y, T, f, P, O, a, W);
      });
      this.In = new g.k({
        K: "div",
        T: "iv-drawer",
        J: { id: "iv-drawer" },
        G: [
          {
            K: "div",
            T: "iv-drawer-header",
            J: { "aria-role": "heading" },
            G: [
              { K: "span", T: "iv-drawer-header-text" },
              {
                K: "button",
                zm: ["iv-drawer-close-button", "ytp-button"],
                J: { "aria-label": "Hide cards", tabindex: "0" },
              },
            ],
          },
          { K: "div", T: "iv-drawer-content" },
        ],
      });
      g.z(this, this.In);
      this.N = this.In.element;
      this.J5 = new g.nt(this.In, 330);
      g.z(this, this.J5);
      this.UZ = g.hi("iv-drawer-header-text", this.N);
      this.D = g.hi("iv-drawer-content", this.N);
      this.addCueRange(
        0,
        d.videoData.lengthSeconds * 1e3,
        "",
        function () {
          Y.SK && Z5(Y, "YOUTUBE_DRAWER_AUTO_OPEN");
        },
        function () {
          (Y.SK = Y.Z) && zr(Y);
        }
      );
      this.Tm = new g.De(this);
      g.z(this, this.Tm);
      this.S.addEventListener("videodatachange", this.W3.bind(this));
    },
    EF = function (Z) {
      Z = g.Hc(Z);
      delete v_[Z];
      g.xG(v_) && i6 && i6.stop();
    },
    tGi = function (Z, I) {
      return g.Xe(Z.cards, function (d) {
        return d.qI.id === I;
      });
    },
    Ov = function (Z) {
      return Z.L && Z.L.qI
        ? Z.L.qI
        : Z.cards[0] && Z.cards[0].qI
        ? Z.cards[0].qI
        : null;
    },
    uI0 = function (Z, I) {
      if (!g.MV(Z.S.getRootNode(), "ytp-cards-teaser-shown")) {
        if (Z.L !== I) {
          var d = g.vv(),
            Y = Z.L ? Z.L.qI.Pb : Z.Pb;
          d && Y && g.Ju(d, [Y]);
          Z.L = I;
          f4(Z);
        }
        (d = Z.isInitialized && Z.gK().style.display == "none") ||
          ((d = Z.context.S.getPlayerState()),
          (Y = d === 0 && Z.context.S.getCurrentTime() === 0),
          (d = !(d === 1 || d === 3 || Y)));
        if (!d && I.qI.teaserDurationMs) {
          var T;
          d = {
            teaserText: I.qI.teaserText,
            durationMs: I.qI.teaserDurationMs,
            onClickCommand: I.qI.onClickCommand,
            Cm: (T = I.qI.Cm) != null ? T : null,
          };
          Z.S.sW(!0, d);
        }
        Z.d4.isActive() ||
          ((!Z.Z || (!Z.Bj.isActive() && Z.mJ)) && CSd(Z, I),
          Z.d4.start(910 + I.qI.teaserDurationMs));
      }
    },
    aT = function (Z) {
      if (Z.qv) var I = Z.qv.thumbnails;
      return INg(I ? I[I.length - 1].url : null);
    },
    G9V = function (Z, I, d) {
      this.type = Z;
      this.trigger = I;
      this.url = d;
    },
    b3M = function (Z, I) {
      I = !I.isCued() && !g.b(I, 1024);
      Z.D.o0(I);
      Z.Z.o0(I);
    },
    JYL = function (Z, I, d, Y, T, f, P) {
      this.L = Z;
      this.Z = I;
      this.U = d;
      this.videoData = Y;
      this.logger = T;
      this.S = f;
      this.D = P;
    },
    qTg = function (Z, I) {
      var d = {
        startMs: Math.floor(Number(Z.startMs)),
        impressionUrls: tw(Z.impressionUrls || [], uQ),
        elements: tw(Z.elements || [], function (Y, T) {
          return hTg(I, Y, T);
        }),
      };
      Z.trackingParams && (d.visualElement = g.p0(Z.trackingParams));
      return d;
    },
    v1g = function (Z, I) {
      switch (I.type) {
        case "simple":
          Z = Z.Ns;
          var d = I.displayDomain
            ? { K: "div", T: "iv-card-image-text", Z1: I.displayDomain }
            : void 0;
          var Y = mTv(I);
          d = {
            K: "div",
            zm: ["iv-card"],
            G: [
              {
                K: "a",
                T: "iv-click-target",
                J: { href: I.url ? rb(I.url) || "" : "" },
                G: [
                  dY(I.imageUrl, d),
                  {
                    K: "div",
                    T: "iv-card-content",
                    G: [YN("h2", void 0, I.title), Y],
                  },
                ],
              },
            ],
          };
          d = new g.k(d);
          PH(Z, g.df("iv-click-target", d.element), I, I.url);
          I = d;
          break;
        case "collaborator":
          Z = Z.Ns;
          d = {
            K: "div",
            zm: ["iv-card", "iv-card-channel"],
            G: [
              {
                K: "a",
                zm: ["iv-click-target"],
                J: { href: rb(I.url) || "", "data-ytid": I.channelId },
                G: [
                  dY(I.profileImageUrl),
                  {
                    K: "div",
                    T: "iv-card-content",
                    G: [
                      H3v(I),
                      { K: "h2", T: "iv-card-primary-link", Z1: I.title },
                      Gz0(I),
                    ],
                  },
                ],
              },
            ],
          };
          d = new g.k(d);
          PH(Z, g.df("iv-click-target", d.element), I, I.url);
          I = d;
          break;
        case "playlist":
          Z = Z.Ns;
          d = {
            K: "div",
            zm: ["iv-card", "iv-card-playlist"],
            G: [
              {
                K: "a",
                T: "iv-click-target",
                J: { href: rb(I.url) || "" },
                G: [
                  dY(I.PV, {
                    K: "div",
                    T: "iv-card-image-overlay",
                    G: [
                      {
                        K: "span",
                        T: "iv-card-playlist-video-count",
                        Z1: I.playlistVideoCount,
                      },
                    ],
                  }),
                  {
                    K: "div",
                    T: "iv-card-content",
                    G: [
                      H3v(I),
                      YN("h2", "iv-card-primary-link", I.title),
                      Gz0(I),
                    ],
                  },
                ],
              },
            ],
          };
          d = new g.k(d);
          PH(Z, g.df("iv-click-target", d.element), I, I.url);
          I = d;
          break;
        case "productListing":
          Z = Z.Ns;
          var T = I.offers.length != 0;
          d = ["iv-card"];
          Y = "";
          var f = mTv(I);
          T &&
            (d.push("iv-card-product-listing"),
            (Y = "iv-card-primary-link"),
            (f = I.offers[0]),
            (T = []),
            f.price &&
              T.push({ K: "div", T: "iv-card-offer-price", Z1: f.price }),
            f.merchant &&
              T.push({ K: "div", T: "iv-card-offer-merchant", Z1: f.merchant }),
            (f = { K: "div", G: T }));
          T = I.url ? rb(I.url) || "" : "";
          d = {
            K: "div",
            zm: d,
            J: { tabindex: "0" },
            G: [
              {
                K: "a",
                zm: ["iv-card-image", "iv-click-target"],
                J: {
                  style: "background-image: url(" + I.imageUrl + ");",
                  href: T,
                  "aria-hidden": "true",
                  tabindex: "-1",
                },
              },
              {
                K: "div",
                T: "iv-card-content",
                G: [
                  I.sponsored
                    ? {
                        K: "div",
                        T: "iv-card-sponsored",
                        G: [
                          "Sponsored",
                          {
                            K: "div",
                            T: "iv-ad-info-container",
                            G: [
                              { K: "div", T: "iv-ad-info", Z1: "{{adInfo}}" },
                              {
                                K: "div",
                                T: "iv-ad-info-icon-container",
                                G: [
                                  { K: "div", T: "iv-ad-info-icon" },
                                  { K: "div", T: "iv-ad-info-callout" },
                                ],
                              },
                            ],
                          },
                        ],
                      }
                    : "",
                  {
                    K: "a",
                    T: "iv-click-target",
                    J: { href: T },
                    G: [YN("h2", Y, I.title), f],
                  },
                ],
              },
            ],
          };
          d = new g.k(d);
          Y = g.vX("span");
          g.UC(
            Y,
            "You are seeing this product because we think it is relevant to the video. Google may be compensated by the merchant."
          );
          d.setContent(Y, "adInfo");
          PH(Z, g.df("iv-click-target", d.element), I, I.url);
          I = d;
          break;
        case "video":
          Z = Z.Ns;
          Y = I.videoDuration
            ? { K: "span", T: "iv-card-video-duration", Z1: I.videoDuration }
            : void 0;
          f = I.isLiveNow
            ? { K: "span", zm: ["yt-badge", "yt-badge-live"], Z1: "LIVE NOW" }
            : null;
          T = {
            K: "div",
            zm: ["iv-card", "iv-card-video"],
            G: [
              {
                K: "a",
                T: "iv-click-target",
                J: { href: ((d = I.url) == null ? void 0 : rb(d)) || "" },
                G: [
                  dY(I.PV, Y),
                  {
                    K: "div",
                    T: "iv-card-content",
                    G: [
                      H3v(I),
                      YN("h2", "iv-card-primary-link", I.title),
                      Gz0(I),
                      f,
                    ],
                  },
                ],
              },
            ],
          };
          d = new g.k(T);
          PH(Z, g.df("iv-click-target", d.element), I, I.url);
          I = d;
          break;
        default:
          return null;
      }
      return I;
    },
    cXv = function (Z, I, d, Y, T) {
      Z.Z.stop();
      if (!Z.N) {
        var f = g.C2(I);
        Z.L ||
          ((I.style.width = g.Sd(f.width, !0)),
          (d.style.width = g.Sd(f.width, !0)));
        g.K2(
          Y,
          "top",
          f.height - Math.max(Math.min(f.height, T) / 2 + 10, 20) + "px"
        );
        g.K2(Y, "right", "1px");
        Z.N = !0;
        g.o3(I, !0);
        Z.B = new g.uX(
          function () {
            g.xw(this.gK(), "iv-branding-active");
          },
          0,
          Z
        );
        Z.B.start();
      }
    },
    xTu = function (Z, I) {
      var d = null;
      switch (I.type) {
        case "VIDEO":
          Z = {
            K: "div",
            zm: ["ytp-ce-element", "ytp-ce-video"],
            J: {
              tabindex: "0",
              "aria-label": I.wA || "",
              "aria-hidden": "true",
            },
            G: [
              { K: "div", T: "ytp-ce-element-shadow" },
              { K: "div", T: "ytp-ce-covering-image", J: aT(I) },
              { K: "div", T: "ytp-ce-covering-shadow-top" },
              {
                K: "a",
                T: "ytp-ce-covering-overlay",
                J: { href: jc(Z, I.targetUrl), tabindex: "-1" },
                G: [
                  {
                    K: "div",
                    zm: ["ytp-ce-video-title", "ytp-webkit-ellipsis"],
                    J: { dir: g.h0(I.title || "") },
                    Z1: I.title,
                  },
                  {
                    K: "div",
                    T: I.iX
                      ? "ytp-ce-live-video-duration"
                      : "ytp-ce-video-duration",
                    Z1: I.videoDuration || void 0,
                  },
                ],
              },
            ],
          };
          d = new g.k(Z);
          break;
        case "PLAYLIST":
          Z = {
            K: "div",
            zm: ["ytp-ce-element", "ytp-ce-playlist"],
            J: {
              tabindex: "0",
              "aria-label": I.wA || "",
              "aria-hidden": "true",
            },
            G: [
              { K: "div", T: "ytp-ce-element-shadow" },
              { K: "div", T: "ytp-ce-covering-image", J: aT(I) },
              { K: "div", T: "ytp-ce-covering-shadow-top" },
              {
                K: "a",
                T: "ytp-ce-covering-overlay",
                J: { href: jc(Z, I.targetUrl), tabindex: "-1" },
                G: [
                  {
                    K: "div",
                    zm: ["ytp-ce-playlist-title", "ytp-webkit-ellipsis"],
                    J: { dir: g.h0(I.title || "") },
                    Z1: I.title,
                  },
                  {
                    K: "div",
                    T: "ytp-ce-playlist-count",
                    G: [
                      { K: "div", T: "ytp-ce-playlist-icon" },
                      {
                        K: "div",
                        T: "ytp-ce-playlist-count-text",
                        Z1: I.playlistLength || void 0,
                      },
                    ],
                  },
                ],
              },
            ],
          };
          d = new g.k(Z);
          break;
        case "CHANNEL":
          d = {
            K: "div",
            zm: [
              "ytp-ce-element",
              "ytp-ce-channel",
              I.isSubscribe ? "ytp-ce-channel-this" : "ytp-ce-channel-that",
            ],
            J: {
              tabindex: "0",
              "aria-label": I.wA || "",
              "aria-hidden": "true",
            },
            G: [
              { K: "div", T: "ytp-ce-element-shadow" },
              {
                K: "div",
                T: "ytp-ce-expanding-overlay",
                G: [
                  { K: "div", T: "ytp-ce-expanding-overlay-hider" },
                  { K: "div", T: "ytp-ce-expanding-overlay-background" },
                  {
                    K: "div",
                    T: "ytp-ce-expanding-overlay-content",
                    G: [
                      {
                        K: "div",
                        T: "ytp-ce-expanding-overlay-body",
                        G: [
                          {
                            K: "div",
                            T: "ytp-ce-expanding-overlay-body-padding",
                            G: [
                              {
                                K: "a",
                                zm: ["ytp-ce-channel-title", "ytp-ce-link"],
                                J: {
                                  href: jc(Z, I.targetUrl),
                                  target: "_blank",
                                  tabindex: "-1",
                                  dir: g.h0(I.title || ""),
                                },
                                Z1: I.title,
                              },
                              I.subscribeButton
                                ? {
                                    K: "div",
                                    T: "ytp-ce-subscribe-container",
                                    G: [
                                      {
                                        K: "div",
                                        T: "ytp-ce-channel-subscribe",
                                      },
                                    ],
                                  }
                                : "",
                              I.subscribersText
                                ? {
                                    K: "div",
                                    T: "ytp-ce-channel-subscribers-text",
                                    Z1: I.subscribersText,
                                  }
                                : "",
                              I.metadata
                                ? {
                                    K: "div",
                                    zm: [
                                      "ytp-ce-channel-metadata",
                                      "yt-ui-ellipsis",
                                      "yt-ui-ellipsis-3",
                                    ],
                                    Z1: I.metadata,
                                  }
                                : "",
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              { K: "div", T: "ytp-ce-expanding-image", J: aT(I) },
            ],
          };
          d = new g.k(d);
          var Y = g.YR(
            document,
            "div",
            "ytp-ce-channel-subscribe",
            d.element
          )[0];
          if (I.subscribeButton && I.channelId) {
            g.xw(Y, "ytp-ce-subscribe-button");
            if (Z.player.C().D) {
              var T = null;
              var f = I.sessionData.itct;
            } else (T = "endscreen"), (f = null);
            T = new g.pr(
              I.subscribeButton.subscribeText,
              I.subscribeButton.subscribeCount,
              I.subscribeButton.unsubscribeText,
              I.subscribeButton.unsubscribeCount,
              !!I.subscribeButton.enabled,
              !!I.subscribeButton.classic,
              I.channelId,
              !!I.subscribeButton.subscribed,
              T,
              f,
              Z.player,
              !1
            );
            Y.appendChild(T.element);
            Z.X.push(T);
          }
          break;
        case "WEBSITE":
          Z = {
            K: "div",
            zm: ["ytp-ce-element", "ytp-ce-website"],
            J: {
              tabindex: "0",
              "aria-label": I.wA || "",
              "aria-hidden": "true",
            },
            G: [
              { K: "div", T: "ytp-ce-element-shadow" },
              {
                K: "div",
                T: "ytp-ce-expanding-overlay",
                G: [
                  { K: "div", T: "ytp-ce-expanding-overlay-hider" },
                  { K: "div", T: "ytp-ce-expanding-overlay-background" },
                  {
                    K: "div",
                    T: "ytp-ce-expanding-overlay-content",
                    G: [
                      {
                        K: "div",
                        T: "ytp-ce-expanding-overlay-body",
                        G: [
                          {
                            K: "div",
                            T: "ytp-ce-expanding-overlay-body-padding",
                            G: [
                              {
                                K: "div",
                                T: "ytp-ce-website-title",
                                J: { dir: g.h0(I.title || "") },
                                Z1: I.title,
                              },
                              {
                                K: "div",
                                T: "ytp-ce-website-metadata",
                                Z1: I.metadata,
                              },
                              {
                                K: "a",
                                zm: ["ytp-ce-website-goto", "ytp-ce-link"],
                                J: {
                                  href: jc(Z, I.targetUrl),
                                  target: "_blank",
                                  tabindex: "-1",
                                },
                                Z1: I.callToAction,
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              { K: "div", T: "ytp-ce-expanding-image", J: aT(I) },
              { K: "div", T: "ytp-ce-expanding-icon", J: INg(I.iconUrl) },
            ],
          };
          d = new g.k(Z);
          break;
        case "CREATOR_MERCHANDISE":
          (d = ""),
            I.productPrice &&
              ((d = {
                K: "div",
                T: "ytp-ce-merchandise-price-container",
                G: [
                  {
                    K: "div",
                    T: "ytp-ce-merchandise-price",
                    Z1: I.productPrice,
                  },
                ],
              }),
              I.additionalFeesText &&
                d.G.push({
                  K: "div",
                  T: "ytp-ce-merchandise-additional-fees",
                  Z1: I.additionalFeesText,
                })),
            (Z = {
              K: "div",
              zm: ["ytp-ce-element", "ytp-ce-merchandise"],
              J: {
                tabindex: "0",
                "aria-label": I.wA || "",
                "aria-hidden": "true",
              },
              G: [
                { K: "div", T: "ytp-ce-element-shadow" },
                {
                  K: "div",
                  T: "ytp-ce-expanding-overlay",
                  G: [
                    { K: "div", T: "ytp-ce-expanding-overlay-hider" },
                    { K: "div", T: "ytp-ce-expanding-overlay-background" },
                    {
                      K: "div",
                      T: "ytp-ce-expanding-overlay-content",
                      G: [
                        {
                          K: "div",
                          T: "ytp-ce-expanding-overlay-body",
                          G: [
                            {
                              K: "div",
                              T: "ytp-ce-expanding-overlay-body-padding",
                              G: [
                                {
                                  K: "div",
                                  T: "ytp-ce-merchandise-title",
                                  J: { dir: g.h0(I.title || "") },
                                  Z1: I.title,
                                },
                                d,
                                {
                                  K: "div",
                                  T: "ytp-ce-merchandise-metadata",
                                  Z1: I.metadata,
                                },
                                {
                                  K: "a",
                                  zm: [
                                    "ytp-ce-merchandise-goto",
                                    "ytp-ce-link",
                                  ],
                                  J: {
                                    href: jc(Z, I.targetUrl),
                                    target: "_blank",
                                    tabindex: "-1",
                                  },
                                  Z1: I.callToAction,
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                { K: "div", T: "ytp-ce-expanding-image", J: aT(I) },
                {
                  K: "div",
                  T: "ytp-ce-merchandise-invideo-cta-container",
                  G: [
                    {
                      K: "div",
                      T: "ytp-ce-merchandise-invideo-cta",
                      Z1: I.callToAction || void 0,
                    },
                  ],
                },
              ],
            }),
            (d = new g.k(Z));
      }
      I.isPlaceholder && g.xw(d.element, "ytp-ce-placeholder");
      return d;
    },
    kzg = function (Z) {
      Z.N && (g.iN.clearTimeout(Z.N), (Z.N = null));
    },
    T7 = function (Z, I, d, Y) {
      var T = 1,
        f = void 0,
        P = -1;
      if (d) {
        var O = !1;
        f = function () {
          T--;
          T || O || (clearTimeout(P), (O = !0), d());
        };
        P = setTimeout(function () {
          O = !0;
          d();
        }, 1e3);
      }
      I = g.t(I || []);
      for (var a = I.next(); !a.done; a = I.next())
        (a = a.value), T++, g.E1(a, f);
      Y && (T++, Y !== 0 && Z.S.sendVideoStatsEngageEvent(Y, f));
    },
    TZd = function (Z, I, d) {
      UF.call(this, Z, I, d);
      var Y = this;
      this.X = this.isCollapsed = this.In = !1;
      this.j = 5e3;
      this.D = this.Z = this.L = this.N = null;
      this.V = this.createElement({ K: "div", zm: ["iv-promo-contents"] });
      this.B = new g.uX(
        function () {
          Y.L.setAttribute("aria-hidden", "true");
          g.o3(Y.Z, !1);
          g.o3(Y.D, !0);
        },
        700,
        this
      );
      g.z(this, this.B);
    },
    yXM = function (Z, I) {
      Z.kS = I;
      var d = Z.S.getVideoData();
      if (!d) return !1;
      d = g.F73(d);
      if (d == null ? 0 : d.markersMap)
        for (
          var Y, T = 0;
          ((Y = d) == null ? void 0 : Y.markersMap.length) > T;
          T++
        ) {
          var f = void 0,
            P = (f = d) == null ? void 0 : f.markersMap[T];
          if (
            P.key === "ERROR_CORRECTION_MARKERS" &&
            ((f = void 0),
            (P = (f = P.value) == null ? void 0 : f.markers) && P.length > 0)
          )
            return (
              (Y = void 0),
              (I.startMs =
                ((Y = g.y(P[0], g.RLl)) == null
                  ? void 0
                  : Y.timeRangeStartMillis) || 0),
              (Z.kS = null),
              !0
            );
        }
      return !1;
    },
    pwv = function (Z) {
      var I = g.lg(),
        d = g.vv();
      d &&
        I &&
        Z.endscreen.visualElement &&
        g.t6(g.$5)(void 0, d, I, Z.endscreen.visualElement);
    },
    QW = function (Z, I) {
      g.p.call(this);
      var d = this;
      this.element = Z;
      this.context = I;
      this.y5 = !1;
      this.sZ = new Map();
      this.on = new Map();
      this.context.S.addEventListener(g.E2("annotations_module"), function (Y) {
        (Y = d.sZ.get(Y)) && Y.apply(d);
      });
      this.context.S.addEventListener(g.bx("annotations_module"), function (Y) {
        (Y = d.on.get(Y)) && Y.apply(d);
      });
    },
    g1$ = function (Z, I) {
      if (I.channel_name) {
        var d = Z.createElement({
            K: "div",
            zm: ["iv-branding-context-name"],
            Z1: I.channel_name,
          }),
          Y = Z.createElement({
            K: "div",
            zm: ["iv-branding-context-subscribe"],
          }),
          T = I.standalone_subscribe_button_data;
        T &&
          ((Z.L = new g.pr(
            T.subscribeText,
            T.subscribeCount,
            T.unsubscribeText,
            T.unsubscribeCount,
            !!T.enabled,
            !!T.classic,
            I.channel_id,
            !!T.subscribed,
            T.feature,
            I.session_data.itct,
            Z.context.S,
            !1
          )),
          Z.L.i5(Y));
        var f = Z.createElement({
            K: "div",
            zm: ["iv-branding-context-subscribe-caret"],
          }),
          P = Z.createElement({
            K: "div",
            zm: ["branding-context-container-inner"],
          });
        P.appendChild(f);
        P.appendChild(d);
        P.appendChild(Y);
        g.o3(P, !1);
        var O = Z.createElement({
          K: "div",
          zm: ["branding-context-container-outer"],
        });
        O.appendChild(P);
        g.K2(O, "right", I.image_width + "px");
        g.ta(Z.gK(), O);
        Z.Z = new g.uX(function () {
          $TL(Z, P, O);
        }, 500);
        g.z(Z, Z.Z);
        Z.context.L.listen(Z.gK(), "mouseover", function () {
          cXv(Z, P, O, f, I.image_height);
        });
        Z.context.L.listen(Z.gK(), "mouseout", function () {
          Z.Z.start();
        });
      }
    },
    E1d = function (Z, I) {
      this.context = Z;
      this.L = I;
    },
    H3v = function (Z) {
      return Z.customMessage
        ? YN("div", "iv-card-message", Z.customMessage)
        : "";
    },
    $h0 = function (Z, I) {
      Z.method = "POST";
      Z.postParams = Z.postParams || {};
      I.a7 && (Z.postParams.ic_coll = I.a7);
      I.Ky && (Z.postParams.ic_xml = I.Ky);
      I.o5 && (Z.postParams.ic_track = I.o5);
    },
    c_ = function (Z, I, d, Y) {
      return {
        feature: d.feature ? d.feature : "cards",
        src_vid: Z.context.videoData.videoId,
        annotation_id: I,
        ei: Z.context.videoData.eventId || "",
        itct: Y.trackingParams || "",
      };
    },
    f4 = function (Z) {
      g.zL(Z.S.getRootNode(), "ytp-cards-shopping-active", VG0(Z));
    },
    M4 = function (Z, I, d, Y, T, f, P) {
      Z.context.L.listen(I, "click", function (O) {
        Z.bS(d, Y, T, f || [], P || 0, O);
      });
      Z.context.L.listen(I, "touchstart", function () {
        Z.y5 = !1;
      });
      Z.context.L.listen(I, "touchmove", function () {
        Z.y5 = !0;
      });
    },
    KQW = function (Z, I, d) {
      function Y() {
        f(1);
      }
      function T() {
        f(-1);
      }
      function f(a) {
        Z.V += a;
        Z.V > 0
          ? (g.xw(I.element, "ytp-ce-force-expand"), x7(Z, d.id, !0))
          : (g.KF(I.element, "ytp-ce-force-expand"),
            g.KF(I.element, "ytp-ce-element-hover"),
            x7(Z, d.id, !1));
      }
      function P(a) {
        a &&
          (I.listen("blur", function () {
            a.style.display != "none" && Z.LS && a.focus();
          }),
          I.W(a, "focus", Y),
          I.W(a, "blur", T));
      }
      I.listen("mouseenter", function () {
        LQW(Z, I, d);
      });
      I.listen("mouseleave", function () {
        yY$(Z, I, d);
      });
      Z.player.C().D ||
        I.listen("click", function () {
          g.xw(I.element, "ytp-ce-element-hover");
        });
      I.listen("click", function (a) {
        DTW(Z, d, a);
      });
      I.listen("keypress", function (a) {
        DTW(Z, d, a);
      });
      I.listen("focus", function () {
        LQW(Z, I, d);
      });
      I.listen("blur", function () {
        yY$(Z, I, d);
      });
      I.listen("touchstart", function () {
        LQW(Z, I, d);
      });
      var O = g.hi("ytp-ce-expanding-overlay-hider", I.element);
      O &&
        I.W(O, "touchstart", function (a) {
          a.stopPropagation();
          g.KF(I.element, "ytp-ce-element-hover");
          g.KF(I.element, "ytp-ce-force-expand");
        });
      I.listen("keydown", function (a) {
        Z.LS = a.keyCode === 9 && !a.shiftKey;
      });
      P(g.hi("ytp-sb-subscribe", I.element));
      P(g.hi("ytp-sb-unsubscribe", I.element));
      I.listen("focus", Y);
      I.listen("blur", T);
    },
    rb = function (Z) {
      return Z.value ? Z.value : null;
    };
  g.GR.prototype.sW = g.rk(39, function (Z, I) {
    var d = g.f6(this.nM());
    d && d.sW(Z, I);
  });
  var v_ = {},
    i6 = null;
  g.uN(XN, g.ev);
  g.n = XN.prototype;
  g.n.getDuration = function () {
    return this.duration;
  };
  g.n.play = function (Z) {
    if (Z || this.L == 0) (this.progress = 0), (this.coords = this.D);
    else if (this.isPlaying()) return !1;
    EF(this);
    this.startTime = Z = g.QY();
    this.isPaused() && (this.startTime -= this.duration * this.progress);
    this.endTime = this.startTime + this.duration;
    this.N = this.startTime;
    this.progress || this.Kb();
    this.V8("play");
    this.isPaused() && this.V8("resume");
    this.L = 1;
    var I = g.Hc(this);
    I in v_ || (v_[I] = this);
    Nxp();
    V2p(this, Z);
    return !0;
  };
  g.n.stop = function (Z) {
    EF(this);
    this.L = 0;
    Z && (this.progress = 1);
    EnW(this, this.progress);
    this.onStop();
    this.m7();
  };
  g.n.pause = function () {
    this.isPlaying() && (EF(this), (this.L = -1), this.V8("pause"));
  };
  g.n.g4 = function () {
    this.L == 0 || this.stop(!1);
    this.V8("destroy");
    XN.AV.g4.call(this);
  };
  g.n.destroy = function () {
    this.dispose();
  };
  g.n.y7 = function () {
    this.V8("animate");
  };
  g.n.V8 = function (Z) {
    this.dispatchEvent(new AXp(Z, this));
  };
  g.uN(AXp, g.jD);
  g.uN(k7, XN);
  k7.prototype.Z = function () {};
  k7.prototype.y7 = function () {
    this.Z();
    k7.AV.y7.call(this);
  };
  k7.prototype.m7 = function () {
    this.Z();
    k7.AV.m7.call(this);
  };
  k7.prototype.Kb = function () {
    this.Z();
    k7.AV.Kb.call(this);
  };
  g.uN(AYp, k7);
  AYp.prototype.Z = function () {
    this.element.style.left = Math.round(this.coords[0]) + "px";
    this.element.style.top = Math.round(this.coords[1]) + "px";
  };
  g.U(Dhp, g.p);
  g.n = Dhp.prototype;
  g.n.listen = function (Z, I, d, Y) {
    d = (0, g.u5)(d, Y || this.D);
    Z = g.vP(Z, I, d);
    this.L.push(Z);
    return Z;
  };
  g.n.rL = function (Z, I, d, Y) {
    d = (0, g.u5)(d, Y || this.D);
    Z = Bxt(Z, I, d);
    this.L.push(Z);
    return Z;
  };
  g.n.a4 = function (Z) {
    g.zq(Z);
    g.s4(this.L, Z);
  };
  g.n.removeAll = function () {
    g.zq(this.L);
    this.L.length = 0;
  };
  g.n.g4 = function () {
    this.removeAll();
    g.p.prototype.g4.call(this);
  };
  g.U(aNE, g.NI);
  g.n = aNE.prototype;
  g.n.load = function () {
    g.NI.prototype.load.call(this);
    if (!$7(this)) {
      var Z = g.gLO(this.player.getVideoData());
      Z ? ((Z = qTg(Z, SZV(this))), oT(this, Z, !1)) : STu(this);
    }
  };
  g.n.unload = function () {
    oT(this, null);
    this.N && (this.N.abort(), (this.N = null));
    g.NI.prototype.unload.call(this);
  };
  g.n.k$ = function (Z, I) {
    return $7(this)
      ? Z === "loadCustomEndscreenRenderer"
        ? ((Z = qTg(I, "new")), oT(this, Z), !0)
        : null
      : null;
  };
  g.n.getOptions = function () {
    return $7(this) ? ["loadCustomEndscreenRenderer"] : [];
  };
  g.n.CM = function () {
    if (this.endscreen && this.endscreen.elements) {
      var Z = this.player.getVideoContentRect();
      if (Z && Z.width !== 0 && Z.height !== 0) {
        var I = this.player.getPlayerSize();
        if (I && I.width !== 0 && I.height !== 0) {
          var d = Z.width / Z.height;
          var Y = 0;
          for (var T = -1, f = 0; f < MGg.length; f++) {
            var P = Math.abs(I.width - MGg[f]);
            if (T === -1 || Y >= P) (T = f), (Y = P);
          }
          Y = rXv[T];
          this.Z &&
            g.K2(
              this.Z.element,
              "outline-width",
              Math.max(I.width, I.height) + "px"
            );
          for (I = 0; I < this.endscreen.elements.length; ++I)
            if (
              ((f = this.endscreen.elements[I].id),
              (T = this.D[f]),
              (P = this.j[f]),
              T && P)
            ) {
              var O = (P.width * d) / P.aspectRatio,
                a = Math.round(P.width * Z.width);
              f = Math.round(O * Z.height);
              var W = Z.left + Math.round(P.left * Z.width),
                e = Z.top + Math.round(P.top * Z.height);
              g.A9(T.element, a, f);
              g.HQ(T.element, W, e);
              g.IN(T.element, Z9g);
              a > 256 || f > 256
                ? g.xw(T.element, "ytp-ce-large-round")
                : a > 96 || f > 96
                ? g.xw(T.element, "ytp-ce-medium-round")
                : g.xw(T.element, "ytp-ce-small-round");
              g.IN(T.element, Iuv);
              a = P.left + P.width / 2;
              P = P.top + O / 2;
              g.xw(
                T.element,
                a <= 0.5 && P <= 0.5
                  ? "ytp-ce-top-left-quad"
                  : a > 0.5 && P <= 0.5
                  ? "ytp-ce-top-right-quad"
                  : a <= 0.5 && P > 0.5
                  ? "ytp-ce-bottom-left-quad"
                  : "ytp-ce-bottom-right-quad"
              );
              g.IN(T.element, rXv);
              g.xw(T.element, Y);
              (T = g.YR(
                document,
                "div",
                "ytp-ce-expanding-overlay-body",
                T.element
              )[0]) && g.K2(T, "height", f + "px");
            }
        }
      }
    }
  };
  g.n.onCueRangeEnter = function (Z) {
    if (this.endscreen)
      if (Z.getId() === "ytp-ce-in-endscreen")
        p1(this, this.endscreen.impressionUrls),
          (Z = g.vv()) &&
            this.endscreen.visualElement &&
            g.VS(Z, this.endscreen.visualElement),
          this.L &&
            (g.xw(this.L, "ytp-ce-element-show"),
            this.L.removeAttribute("aria-hidden"),
            this.player.Ss()
              ? g.xw(this.L, "ytp-ce-hide-button-lower")
              : g.KF(this.L, "ytp-ce-hide-button-lower"));
      else {
        Z = Z.getId().substring(15);
        var I = this.D[Z],
          d = this.j[Z];
        g.xw(I.element, "ytp-ce-element-show");
        I.element.removeAttribute("aria-hidden");
        I = this.player.getRootNode();
        g.xw(I, "ytp-ce-shown");
        p1(this, d.impressionUrls);
        (I = g.vv()) && g.VS(I, d.visualElement);
        this.player.C().X && this.player.Rn("endscreenelementshown", Z);
      }
  };
  g.n.onCueRangeExit = function (Z) {
    if (Z.getId() === "ytp-ce-in-endscreen")
      this.L &&
        (g.KF(this.L, "ytp-ce-element-show"),
        this.L.setAttribute("aria-hidden", "true"));
    else {
      Z = Z.getId().substring(15);
      var I = this.D[Z];
      g.KF(I.element, "ytp-ce-element-show");
      I.element.setAttribute("aria-hidden", "true");
      I = this.player.getRootNode();
      g.KF(I, "ytp-ce-shown");
      this.player.C().X && this.player.Rn("endscreenelementhidden", Z);
    }
  };
  g.n.Me7 = function (Z) {
    var I = this;
    Z.target === window &&
      new g.uX(function () {
        for (
          var d = g.t(Object.values(I.D)), Y = d.next();
          !Y.done;
          Y = d.next()
        )
          g.IN(Y.value.element, [
            "ytp-ce-force-expand",
            "ytp-ce-element-hover",
            "ytp-ce-element-shadow-show",
          ]);
      }, 0).start();
  };
  g.n.o0 = function (Z) {
    for (
      var I = g.t(Object.values(this.D)), d = I.next();
      !d.done;
      d = I.next()
    )
      (d = d.value),
        Z
          ? d.element.setAttribute("hidden", "")
          : d.element.removeAttribute("hidden");
  };
  g.n.WlS = function (Z) {
    this.L && this.player.getRootNode().removeChild(this.L);
    Z &&
      (g.xw(Z, "ytp-ce-hide-button-container"),
      (this.L = Z),
      g.iS(this.player, this.L, 4));
  };
  var MGg = [346, 426, 470, 506, 570, 640, 853, 1280, 1920],
    rXv =
      "ytp-ce-size-346 ytp-ce-size-426 ytp-ce-size-470 ytp-ce-size-506 ytp-ce-size-570 ytp-ce-size-640 ytp-ce-size-853 ytp-ce-size-1280 ytp-ce-size-1920".split(
        " "
      ),
    Iuv = [
      "ytp-ce-top-left-quad",
      "ytp-ce-top-right-quad",
      "ytp-ce-bottom-left-quad",
      "ytp-ce-bottom-right-quad",
    ],
    Z9g = ["ytp-ce-small-round", "ytp-ce-medium-round", "ytp-ce-large-round"];
  var P0i = { Cyj: "current", ja1: "new" };
  var lvV = { CLOSE: "close", q91: "openUrl", SUBSCRIBE: "subscribe" },
    uDp = {
      Ow4: "click",
      CLOSE: "close",
      Pw5: "hidden",
      HWS: "rollOut",
      lu1: "rollOver",
      bWj: "shown",
    };
  Uhd.prototype.VI = function () {
    var Z = UTV(this, function (I) {
      return I.type === "openUrl" && I.url != null;
    });
    return Z ? Z.url : null;
  };
  var o1d = {
      F0r: "anchored",
      qa: "branding",
      CHANNEL: "channel",
      JK5: "cta",
      y$5: "highlightText",
      H05: "label",
      PLAYLIST: "playlist",
      POPUP: "popup",
      L6r: "speech",
      SUBSCRIBE: "subscribe",
      ifn: "title",
      VIDEO: "video",
      v45: "website",
    },
    dTp = {
      qa: "branding",
      neJ: "card",
      tsr: "drawer",
      GeS: "highlight",
      U_5: "marker",
      vx5: "promotion",
      TEXT: "text",
      Wzm: "widget",
    };
  var eT0 = [
      ".iv-promo .iv-promo-contents .iv-promo-txt .iv-promo-link:after {background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUBAMAAAB/pwA+AAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAAHlBMVEVMaXH////////////////////////////////////Z6AnKAAAACXRSTlMA+/A2IuI1mJIldm0CAAAAAWJLR0QB/wIt3gAAAEVJREFUCNdjYGCYCQUMBJlACOIzIDElIcyZkwxgojOVWWDMSQauMKYySySUOSnBdSaUOZ0lEsac2YqwYiZ+JhwgM7E5HACgzVCI/YJ59AAAAABJRU5ErkJggg==) no-repeat center;background-size:10px;width:10px;height:10px}",
      ".iv-promo .iv-promo-actions .iv-promo-close:after {background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJBAMAAAASvxsjAAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAAJFBMVEVMaXH///////////////////////////////////////////9tKdXLAAAAC3RSTlMAVaQDpaimqQbl5rjXUFUAAAABYktHRAH/Ai3eAAAAPUlEQVQI12MQMmAwEmDwDmaOTmAw39663YCBuXp2MQMDQ+fOBgYG5ujVwQwMptvbgeLaxczVCQwiBgxmAgBkXg1FN5iwiAAAAABJRU5ErkJggg==) no-repeat center;background-size:9px;width:9px;height:9px}",
      ".iv-promo .iv-promo-actions .iv-promo-expand:after {background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAAJBAMAAADnQZCTAAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAAJFBMVEVMaXHMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMz////eMKB4AAAAC3RSTlMAOpE7k5Uvj5kpfRaQSaQAAAABYktHRAsf18TAAAAAHklEQVQI12MQYGBQZmBwTWCo0GSo6AKRQDZQRIABADXXA/UkIpvtAAAAAElFTkSuQmCC) no-repeat center;background-size:4px 9px;width:4px;height:9px}",
      ".iv-promo-website-card-cta-redesign .iv-promo-round-expand-icon:after {background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAQAAAD9CzEMAAAAAmJLR0QA/4ePzL8AAAAJcEhZcwAACxMAAAsTAQCanBgAAAAHdElNRQfgCgUUEztsNfqrAAAAXklEQVRYw+3Uuw2AQAwEUUNXfBpDIvBRMhQwJJAScNrA0r4CdiQHjjAzK4NGKucPAFmCnZcmwcTphBNO9CTGH4VB+/Zm6YlYis9fhedXz38FNvFriCCl808iw8ysrBu65gCeuV/CfgAAAABJRU5ErkJggg==) no-repeat center;background-size:18px 18px;width:18px;height:18px}",
      ".iv-card-link-icon {background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAASBAMAAACk4JNkAAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAAGFBMVEVMaXG7u7u7u7u7u7u7u7u7u7u7u7v///+WKTAlAAAABnRSTlMAFdQWbGj9GiOuAAAAAWJLR0QHFmGI6wAAAEhJREFUCNdjYACBNCBgQGMxMKrBWEJJaRAJRjVlKEsoSQDIAqtSZICwgEIQFkgIZBRECMxiBqsCsVjAqsCygQwwFgMeFgQgswBg2xjLrfC4mgAAAABJRU5ErkJggg==) no-repeat center;background-size:9px;width:9px;height:9px}",
      ".iv-card-playlist-video-count:after {background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYBAMAAAASWSDLAAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAAJFBMVEVMaXH///////////////////////////////////////////9tKdXLAAAAC3RSTlMAvDeyLvxYtDK9Ogx4T1QAAAABYktHRAH/Ai3eAAAAK0lEQVQY02NgoBjshgO8HJoYwKiAMGAD92YHJM7uMCTO9gaEHs4FlPuZAQC8Fj8x/xHjxwAAAABJRU5ErkJggg==) no-repeat center;background-size:24px;width:24px;height:24px}",
    ],
    BZ0 = [
      ".iv-drawer-close-button:after {background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMAgMAAAArG7R0AAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAACVBMVEVMaXH////////OZTV/AAAAAnRSTlMAoKBFbtAAAAABYktHRAH/Ai3eAAAAKUlEQVQI12MIYGBlSGGQBMIUBjbHCQyM0xwYGDIZwBjEBomB5EBqgGoBolQGzYuy51cAAAAASUVORK5CYII=) no-repeat center;background-size:12px;width:12px;height:12px}",
      ".iv-ad-info-icon {background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAsAAAALCAMAAACecocUAAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAAVFBMVEVMaXGUlJSYmJiZmZmYmJiXl5eZmZmZmZmWlpaVlZWOjo6ZmZmSkpKXl5eYmJiYmJiZmZmZmZmZmZmZmZmYmJiJiYmXl5eZmZmYmJiWlpaZmZn///+81lbeAAAAGnRSTlMAE5DM80DliTMMEjccWIM5p1UjaTQNgB5cLlr5mgUAAAABYktHRBsCYNSkAAAAVElEQVQI102NRw7AIBADhw7ppIf/PzQLJ/ZgWSNrFlDaWKMVcs6HmGLwTqjEME6CFDrAXBYIGhNh3TJEg02wHydctvFc7sbrvnXZV8/zfs3T+7u/P7CrAso35YfPAAAAAElFTkSuQmCC) no-repeat center;background-size:11px;width:11px;height:11px}",
      ".annotation-close-button {background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQBAMAAADt3eJSAAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAALVBMVEVMaXEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/Pz9aWloBAQGZmZlbW1v///+X9wUzAAAACHRSTlMANprf+g6lyRmB9hUAAAABYktHRA5vvTBPAAAAWUlEQVQI12NgYBAycVZkAIKwDiBIZWBgrQAx2gMY2DrAIIFBomPWju6VHY0MGh1rbu891dHEYNGx9+yd2x3NDB4d3XfO7uhoQTDgUnDFcO1wA+FWwC2FOQMAdKg6tUSAFEAAAAAASUVORK5CYII=) no-repeat center}",
      ".annotation-link-icon {background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACIAAAAiCAMAAAANmfvwAAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAAUVBMVEVMaXH////////////////////////////////////////////////////////////////////////////////////////////////////////JzkR1AAAAGnRSTlMAfXf+c3xsdGdv/GJoXPtXXflSVk5L7DBH9VeFfsQAAAABYktHRAH/Ai3eAAAAgElEQVQ4y93SSQ6AIAwFULSOOOJs739Qf9SF0VA2uNCu+psHaQJK7cVCqY+Rg92PXA++Q84KnCR03UIRJrFEKMEgZYFQhpyzQHSBWJJAdIVUENtJ3SC0mu3EdOh7zXZiBrRdzQLJ0Y1GfOlpVstD3HaZktX9X/gvRCxvxL6FR7IBS1RTM5xIpLoAAAAASUVORK5CYII=) no-repeat center}",
    ];
  g.U(QW, g.p);
  g.n = QW.prototype;
  g.n.addCueRange = function (Z, I, d, Y, T) {
    Z = new g.S8(Z, I, { id: d, namespace: "annotations_module" });
    Y && this.sZ.set(Z, Y);
    T && this.on.set(Z, T);
    this.context.S.eM([Z], 1);
  };
  g.n.TC = function () {
    this.context.D.subscribe("resize", this.YN, this);
  };
  g.n.gK = function () {
    return this.element;
  };
  g.n.bS = function (Z, I, d, Y, T, f) {
    if (this.y5) return !1;
    f && (f.stopPropagation(), f.preventDefault());
    this.navigate(Z, d, Y, T);
    return !1;
  };
  g.n.show = function () {};
  g.n.hide = function () {};
  g.n.destroy = function () {
    g.r2(this.gK());
  };
  g.n.YN = function () {};
  g.n.navigate = function (Z, I, d, Y) {
    var T = this,
      f = rb(Z);
    if (f) {
      var P = NZg(f, Z.target),
        O = function () {
          Z.L && T.context.S.pauseVideo();
          var a = T.context.videoData.IN || !1,
            W = g.Wt(f || "");
          a && W && (W.v || W.list)
            ? T.context.S.LW(W.v, I, W.list, !1)
            : g.tY(f || "", P === "current" ? "_top" : void 0, I);
        };
      P === "new" && (O(), (O = null));
      T7(this.context.logger, d, O, Y);
      O3M(f) || ((d = g.vv()), (Y = I.itct), d && Y && g.Gy(d, g.p0(Y)));
    }
  };
  g.n.g4 = function () {
    this.sZ.clear();
    this.on.clear();
    g.p.prototype.g4.call(this);
  };
  g.n.createElement = function (Z) {
    Z = new g.k(Z);
    g.z(this, Z);
    return Z.element;
  };
  g.U(sWL, QW);
  g.n = sWL.prototype;
  g.n.W3 = function () {
    this.kS && H_(this, this.kS);
  };
  g.n.isAvailable = function () {
    var Z;
    if ((Z = !!this.cards.length))
      (Z = this.S.getRootNode())
        ? ((Z = g.C2(Z)), (Z = 173 < Z.width && 173 < Z.height))
        : (Z = !1);
    return Z;
  };
  g.n.YN = function () {
    var Z = this.isAvailable();
    g.o3(this.gK(), Z);
    g.zL(this.context.S.getRootNode(), g.dP.IV_DRAWER_ENABLED, Z);
    Gr(this.S);
  };
  g.n.destroy = function () {
    this.S.sW(!1);
    try {
      this.S.getRootNode().removeChild(this.N);
    } catch (Z) {}
    g.Z2(this.LS);
    g.aL(this.Tm);
    this.w4 && this.w4.dispose();
    this.j && this.j.dispose();
    QW.prototype.destroy.call(this);
  };
  g.n.I7 = function () {
    var Z = this;
    this.context.L.listen(
      g.hi("iv-drawer-close-button", this.N),
      "click",
      this.nh,
      this
    );
    this.context.L.listen(this.D, "touchend", function () {
      Z.Bj.start();
    });
    this.context.L.listen(this.D, "scroll", this.Er, this);
    this.context.D.subscribe("onHideControls", function () {
      Z.mJ = !0;
    });
    this.context.D.subscribe("onShowControls", function () {
      Z.mJ = !1;
    });
    this.context.D.subscribe("onVideoAreaChange", function () {
      Z.mJ = g.MV(Z.S.getRootNode(), "ytp-autohide");
    });
    this.LS.push(g.iV("iv-button-shown", this.qZS, this));
    this.LS.push(g.iV("iv-button-hidden", this.WJJ, this));
    k9g(this);
  };
  g.n.findLastIndex = function (Z) {
    if (this.cards.length === 0) return 0;
    var I = g.R9(this.cards, function (d) {
      return Z.qI.startMs > d.qI.startMs ||
        (Z.qI.startMs === d.qI.startMs && Z.qI.timestamp >= d.qI.timestamp)
        ? !0
        : !1;
    });
    return I === -1 ? 0 : I + 1;
  };
  g.n.nh = function () {
    if (this.Z) {
      T7(this.context.logger, Ov(this).OM.close);
      var Z = g.vv();
      Z && this.X && g.Gy(Z, this.X);
      zr(this);
    }
  };
  g.n.Er = function () {
    g.zL(this.N, "iv-drawer-scrolled", this.D.scrollTop > 0);
  };
  g.n.qZS = function () {
    var Z = g.vv(),
      I = Ov(this);
    I = I ? I.Pb : this.Pb;
    Z && I && g.xs(Z, [I]);
  };
  g.n.WJJ = function () {
    var Z = g.vv(),
      I = Ov(this);
    I = I ? I.Pb : this.Pb;
    Z && I && g.Ju(Z, [I]);
  };
  g.n.xj = function () {
    var Z = Ov(this);
    T7(this.context.logger, Z.OM.iJ);
    var I = g.vv();
    if (I && Z)
      if (this.S.Y("web_infocards_teaser_show_logging_fix")) {
        var d = [];
        Z.IK && d.push(Z.IK);
        Z.Pb && d.push(Z.Pb);
        d.length > 0 && g.xs(I, d);
      } else g.xs(I, [Z.IK, Z.Pb]);
  };
  g.n.FJZ = function () {
    var Z = g.vv(),
      I = Ov(this);
    Z && I && g.Ju(Z, [I.IK]);
  };
  g.n.nk = function (Z) {
    var I = Ov(this),
      d = g.vv();
    this.L
      ? Z
        ? ((Z = this.context.logger),
          T7(Z, I.OM.D3),
          Z.S.sendVideoStatsEngageEvent(4, void 0),
          d && I.IK && g.Gy(d, I.IK))
        : ((Z = this.context.logger),
          T7(Z, I.OM.D3),
          Z.S.sendVideoStatsEngageEvent(4, void 0),
          d && I.Pb && g.Gy(d, I.Pb))
      : ((Z = this.context.logger),
        T7(Z, I.OM.D3),
        Z.S.sendVideoStatsEngageEvent(4, void 0),
        d && this.Pb && g.Gy(d, this.Pb));
  };
  g.U(UF, QW);
  UF.prototype.TC = function () {
    QW.prototype.TC.call(this);
    C0p(this);
  };
  UF.prototype.show = function () {
    QW.prototype.show.call(this);
    var Z = g.vv(),
      I = this.annotation.data;
    Z && I && (I = I.session_data) && g.xs(Z, [g.p0(I.itct)]);
  };
  UF.prototype.hide = function () {
    QW.prototype.hide.call(this);
    var Z = g.vv(),
      I = this.annotation.data;
    Z && I && (I = I.session_data) && g.Ju(Z, [g.p0(I.itct)]);
  };
  g.U(y5, UF);
  y5.prototype.show = function () {
    if (!this.isActive) {
      UF.prototype.show.call(this);
      if (!this.V) {
        g.xw(this.gK(), "iv-branding");
        var Z = this.annotation.data;
        this.D = this.createElement({
          K: "img",
          zm: ["branding-img", "iv-click-target"],
          J: {
            "aria-label": "Channel watermark",
            src: Z.image_url,
            width: Z.image_width,
            height: Z.image_height,
          },
        });
        g.o3(this.D, !1);
        var I = this.createElement({
          K: "button",
          zm: ["branding-img-container", "ytp-button"],
        });
        I.appendChild(this.D);
        this.gK().appendChild(I);
        var d = this.annotation.VI();
        d && M4(this, I, d, this.annotation.id, Z.session_data);
        this.context.S.Y("disable_branding_context") || g1$(this, Z);
        this.V = !0;
      }
      g.o3(this.gK(), !0);
      this.isActive = !0;
      if (this.D) {
        try {
          sIM(this, this.D);
        } catch (Y) {}
        g.xw(this.context.S.getRootNode(), "ytp-branding-shown");
        this.context.S.getRootNode().style.setProperty(
          "--branding-image-width",
          this.D.getAttribute("width") + "px"
        );
      }
    }
  };
  y5.prototype.hide = function () {
    this.isActive &&
      (UF.prototype.hide.call(this),
      g.o3(this.gK(), !1),
      (this.isActive = !1),
      g.KF(this.context.S.getRootNode(), "ytp-branding-shown"));
  };
  y5.prototype.destroy = function () {
    this.L && (this.L.dispose(), (this.L = null));
    g.KF(this.context.S.getRootNode(), "ytp-branding-shown");
    UF.prototype.destroy.call(this);
  };
  g.U(TZd, UF);
  g.n = TZd.prototype;
  g.n.show = function () {
    this.isActive ||
      (UF.prototype.show.call(this),
      this.In || (rYu(this), (this.In = !0)),
      g.o3(this.gK(), !0),
      g.hy(
        function () {
          g.KF(this.gK(), "iv-promo-inactive");
        },
        100,
        this
      ),
      this.gK().removeAttribute("aria-hidden"),
      (this.isActive = !0),
      kzg(this),
      JXg(this),
      RT0(this, this.j));
  };
  g.n.hide = function () {
    this.isActive &&
      (g.xw(this.gK(), "iv-promo-inactive"),
      (this.isActive = !1),
      this.gK().setAttribute("aria-hidden", "true"));
  };
  g.n.bS = function (Z, I, d, Y, T, f) {
    return this.isCollapsed ? !1 : UF.prototype.bS.call(this, Z, I, d, Y, T, f);
  };
  g.n.Yn = function (Z) {
    this.X = !0;
    M2g(this, 500, Z);
  };
  g.n.QF = function () {
    this.X = !1;
    zTd(this);
  };
  g.n.xn = function (Z) {
    Z.stopPropagation();
    this.hide();
  };
  g.n.Bc = function (Z) {
    Z.stopPropagation();
    kzg(this);
    this.isCollapsed = !0;
    g.xw(this.gK(), "iv-promo-collapsed-no-delay");
    this.B.start();
  };
  g.n.destroy = function () {
    this.B.dispose();
    UF.prototype.destroy.call(this);
  };
  g.U(wwg, g.NI);
  g.n = wwg.prototype;
  g.n.k$ = function (Z, I) {
    if (!vnM(this.player.C().playerStyle)) return null;
    switch (Z) {
      case "loadCustomAnnotationsXml":
        return (Z = g.aa(I)) && Xtt(this, Z), !0;
      case "removeCustomAnnotationById":
        return I && this.L && (lNp(this.L, I), Gr(this.player)), !0;
    }
    return null;
  };
  g.n.getOptions = function () {
    return vnM(this.player.C().playerStyle)
      ? ["loadCustomAnnotationsXml", "removeCustomAnnotationById"]
      : [];
  };
  g.n.PT = function () {
    var Z = this.player.C(),
      I = this.player.getVideoData(),
      d = Z.annotationsLoadPolicy || I.annotationsLoadPolicy;
    return I.IN || this.player.isMutedByEmbedsMutedAutoplay()
      ? !1
      : (d === 1 && !I.R2) || Z.mJ.get(I.videoId) || g.$Q(I) || g.L2a(I)
      ? !0
      : !1;
  };
  g.n.ut = function () {
    if (this.Z) {
      var Z = this.player.cj().getVideoContentRect(!0);
      g.A9(this.Z.element, Z.width, Z.height);
      g.HQ(this.Z.element, Z.left, Z.top);
    }
    if (this.L) {
      var I = this.player.aF();
      Z = this.L;
      I = I.width;
      g.zL(Z.N, "iv-drawer-small", I <= 426);
      g.zL(Z.N, "iv-drawer-big", I >= 1280);
    }
  };
  g.n.BI = function (Z) {
    b3M(this, Z.state);
    g.b(Z.state, 2) &&
      (this.Ss() &&
        this.sy() &&
        this.player.getPresentingPlayerType() !== 2 &&
        this.EW(!1),
      this.sW(!1));
  };
  g.n.load = function () {
    g.NI.prototype.load.call(this);
    b3M(this, this.player.getPlayerStateObject());
    this.loadNumber++;
    var Z = this.player.getVideoData();
    xhL(this, Z);
    g.iS(this.player, this.Z.element, 4);
    this.ut();
    var I = g.$Q(Z);
    I && mhV(this, I);
    if ((I = g.L2a(Z)) && I.featuredChannel) {
      var d = I.featuredChannel;
      I = I.annotationId || "branding";
      var Y = Z.videoId || null,
        T = Z.eventId || null;
      if (!this.player.C().o4) {
        var f = [];
        d.navigationEndpoint &&
          g.y(d.navigationEndpoint, g.S9) &&
          g.y(d.navigationEndpoint, g.S9).browseId &&
          f.push(
            new G9V(
              "openUrl",
              "click",
              new QIg(
                "/channel/" + g.y(d.navigationEndpoint, g.S9).browseId,
                "new",
                !0,
                !0
              )
            )
          );
        var P = d.watermark.thumbnails[0];
        Y = {
          channel_name: d.channelName,
          end_ms: d.endTimeMs,
          image_height: P.height,
          image_type: 1,
          image_url: P.url,
          image_width: P.width,
          is_mobile: !1,
          session_data: {
            annotation_id: I,
            ei: T,
            feature: "iv",
            itct: d.trackingParams,
            src_vid: Y,
          },
          start_ms: d.startTimeMs,
        };
        if (d.subscribeButton && g.y(d.subscribeButton, g.xR)) {
          Y.channel_id = g.y(d.subscribeButton, g.xR).channelId;
          var O;
          d = g.y(d.subscribeButton, g.xR);
          P = T = null;
          d.subscribed
            ? (d.subscriberCountWithUnsubscribeText &&
                (T = g.Q1(d.subscriberCountWithUnsubscribeText)),
              d.subscriberCountText && (P = g.Q1(d.subscriberCountText)))
            : (d.subscriberCountText && (T = g.Q1(d.subscriberCountText)),
              d.subscriberCountWithSubscribeText &&
                (P = g.Q1(d.subscriberCountWithSubscribeText)));
          var a,
            W =
              ((a = g.y(
                (O = d.signInEndpoint) == null ? void 0 : O.commandMetadata,
                g.hq
              )) == null
                ? void 0
                : a.url) || "";
          O = {
            subscribeText: g.Q1(d.unsubscribedButtonText),
            subscribeCount: T || "",
            unsubscribeText: g.Q1(d.subscribedButtonText),
            unsubscribeCount: P || "",
            enabled: d.enabled || !1,
            classic: !1,
            subscribed: d.subscribed || !1,
            feature: "iv",
            signInUrl: W,
          };
          Y.standalone_subscribe_button_data = O;
        }
        O = new Uhd(I, "branding", "branding", f, Y);
        a = jId(this);
        this.player.Y("web_player_overlay_positioned_layout")
          ? (a.setAttribute("data-overlay-order", "11"),
            this.player.oB(a, 4, !0))
          : this.D.element.appendChild(a);
        O = new y5(a, lQ(this), O);
        O.TC();
        g.z(O, O);
        this.j[I] = O;
      }
    }
    this.CF = g.hi("ytp-cards-button", this.player.getRootNode());
    g.tL(Z) && qZi(this, Z);
  };
  g.n.onVideoDataChange = function (Z) {
    var I = this.player.getVideoData();
    I.Tm && ptW(this, I.Tm, Z);
  };
  g.n.unload = function () {
    this.player.jM("annotations_module");
    for (var Z = g.t(Object.keys(this.j)), I = Z.next(); !I.done; I = Z.next())
      this.j[I.value].destroy();
    this.In = null;
    this.L && (this.L.destroy(), (this.L = null), Gr(this.player));
    this.X = !1;
    this.B && (this.B.abort(), (this.B = null));
    this.LS = !1;
    this.j = {};
    this.D.hide();
    g.NI.prototype.unload.call(this);
    this.Z.detach();
    this.V &&
      (this.player.removeEventListener("videodatachange", this.V),
      (this.V = null));
  };
  g.n.uA = function (Z) {
    Z === this.player.getVideoData().videoId &&
      (this.loaded ? Xwt(this) : this.load());
  };
  g.n.Ss = function () {
    var Z;
    return ((Z = this.L) == null ? void 0 : Z.isAvailable()) || this.LS;
  };
  g.n.sy = function () {
    return !!this.L && this.L.Z;
  };
  g.n.EW = function (Z, I, d) {
    I = I === void 0 ? !1 : I;
    this.Ss();
    this.L &&
      (Z
        ? d
          ? Z5(this.L, d, I)
          : Z5(this.L, "YOUTUBE_DRAWER_AUTO_OPEN", I)
        : zr(this.L));
  };
  g.n.sW = function (Z, I) {
    this.player.publish(Z ? "cardsteasershow" : "cardsteaserhide", I);
  };
  g.n.g4 = function () {
    this.player.C().mJ.unsubscribe("vast_info_card_add", this.uA, this);
    g.KF(this.player.getRootNode(), g.dP.IV_DRAWER_OPEN);
    for (var Z = this.kS, I = g.Kl, d = 0, Y = Z.length; d < Y; d++) I.ze(Z[d]);
    this.kS.length = 0;
    g.NI.prototype.g4.call(this);
  };
  g.n.createElement = function (Z) {
    Z = new g.k(Z);
    g.z(this, Z);
    return Z.element;
  };
  g.cI("annotations_module", wwg);
  g.cI("creatorendscreen", aNE);
})(_yt_player);
