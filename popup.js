import {connectPanel} from "./panel.js";
// node_modules/geos-wasm/build/package/geos.slim.esm.js
var e = "undefined" != typeof global ? global : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {};
function r() {
  throw new Error("setTimeout has not been defined");
}
function n() {
  throw new Error("clearTimeout has not been defined");
}
var t = r;
var u = n;
function _(e2) {
  if (t === setTimeout) return setTimeout(e2, 0);
  if ((t === r || !t) && setTimeout) return t = setTimeout, setTimeout(e2, 0);
  try {
    return t(e2, 0);
  } catch (r2) {
    try {
      return t.call(null, e2, 0);
    } catch (r3) {
      return t.call(this, e2, 0);
    }
  }
}
"function" == typeof e.setTimeout && (t = setTimeout), "function" == typeof e.clearTimeout && (u = clearTimeout);
var a;
var S = [];
var m = false;
var G = -1;
function o() {
  m && a && (m = false, a.length ? S = a.concat(S) : G = -1, S.length && E());
}
function E() {
  if (!m) {
    var e2 = _(o);
    m = true;
    for (var r2 = S.length; r2; ) {
      for (a = S, S = []; ++G < r2; ) a && a[G].run();
      G = -1, r2 = S.length;
    }
    a = null, m = false, (function(e3) {
      if (u === clearTimeout) return clearTimeout(e3);
      if ((u === n || !u) && clearTimeout) return u = clearTimeout, clearTimeout(e3);
      try {
        return u(e3);
      } catch (r3) {
        try {
          return u.call(null, e3);
        } catch (r4) {
          return u.call(this, e3);
        }
      }
    })(e2);
  }
}
function O(e2, r2) {
  this.fun = e2, this.array = r2;
}
O.prototype.run = function() {
  this.fun.apply(null, this.array);
};
function i() {
}
var l = i;
var s = i;
var b = i;
var c = i;
var d = i;
var p = i;
var C = i;
var g = e.performance || {};
var f = g.now || g.mozNow || g.msNow || g.oNow || g.webkitNow || function() {
  return (/* @__PURE__ */ new Date()).getTime();
};
var y = /* @__PURE__ */ new Date();
var P = { nextTick: function(e2) {
  var r2 = new Array(arguments.length - 1);
  if (arguments.length > 1) for (var n2 = 1; n2 < arguments.length; n2++) r2[n2 - 1] = arguments[n2];
  S.push(new O(e2, r2)), 1 !== S.length || m || _(E);
}, title: "browser", browser: true, env: {}, argv: [], version: "", versions: {}, on: l, addListener: s, once: b, off: c, removeListener: d, removeAllListeners: p, emit: C, binding: function(e2) {
  throw new Error("process.binding is not supported");
}, cwd: function() {
  return "/";
}, chdir: function(e2) {
  throw new Error("process.chdir is not supported");
}, umask: function() {
  return 0;
}, hrtime: function(e2) {
  var r2 = 1e-3 * f.call(g), n2 = Math.floor(r2), t2 = Math.floor(r2 % 1 * 1e9);
  return e2 && (n2 -= e2[0], (t2 -= e2[1]) < 0 && (n2--, t2 += 1e9)), [n2, t2];
}, platform: "browser", release: {}, config: {}, uptime: function() {
  return (/* @__PURE__ */ new Date() - y) / 1e3;
} };
var W = { Module: { _malloc: null, getValue: null, setValue: null, UTF8ToString: null, stringToUTF8: null } };
var w = /* @__PURE__ */ (function(e2) {
  let r2;
  return function(n2 = {}) {
    if (r2) return r2;
    const t2 = W.Module, { wasmUrl: u2, wasmBinary: _2, wasmModule: a2 } = n2;
    delete t2.locateFile, delete t2.wasmBinary, delete t2.instantiateWasm, u2 && (t2.locateFile = () => String(u2)), _2 && (t2.wasmBinary = _2);
    const S2 = new Promise(((r3, u3) => {
      a2 && (t2.instantiateWasm = (e3, r4) => (WebAssembly.instantiate(a2, e3).then(((e4) => r4(e4, a2))).catch(u3), {})), t2.print = function(e3) {
        console.debug(`geos stdout: ${e3}`);
      }, t2.printErr = function(e3) {
        console.error(`geos stderr: ${e3}`);
      }, t2.onRuntimeInitialized = function() {
        try {
          !(function(e3 = {}) {
            const { autoInit: r4 = true, errorHandler: n3 = null, noticeHandler: t3 = null } = e3;
            if (W.initGEOS) return;
            const u4 = W.Module;
            W._ctx = null, (function(e4, r5) {
              r5.GEOSBufCapStyles = { GEOSBUF_CAP_ROUND: 1, GEOSBUF_CAP_FLAT: 2, GEOSBUF_CAP_SQUARE: 3 }, r5.GEOSBufJoinStyles = { GEOSBUF_JOIN_ROUND: 1, GEOSBUF_JOIN_MITRE: 2, GEOSBUF_JOIN_BEVEL: 3 }, r5.GEOSGeomTypes = { GEOS_POINT: 0, GEOS_LINESTRING: 1, GEOS_LINEARRING: 2, GEOS_POLYGON: 3, GEOS_MULTIPOINT: 4, GEOS_MULTILINESTRING: 5, GEOS_MULTIPOLYGON: 6, GEOS_GEOMETRYCOLLECTION: 7 }, r5.GEOSMakeValidMethods = { GEOS_MAKE_VALID_LINEWORK: 0, GEOS_MAKE_VALID_STRUCTURE: 1 }, r5.GEOSOverlapMerge = { GEOS_MERGE_LONGEST_BORDER: 0, GEOS_MERGE_MAX_AREA: 1, GEOS_MERGE_MIN_AREA: 2, GEOS_MERGE_MIN_INDEX: 3 }, r5.GEOSPolygonHullParameterModes = { GEOSHULL_PARAM_VERTEX_RATIO: 1, GEOSHULL_PARAM_AREA_RATIO: 2 }, r5.GEOSPrecisionRules = { GEOS_PREC_VALID_OUTPUT: 0, GEOS_PREC_NO_TOPO: 1, GEOS_PREC_KEEP_COLLAPSED: 2 }, r5.GEOSRelateBoundaryNodeRules = { GEOSRELATE_BNR_MOD2: 1, GEOSRELATE_BNR_OGC: 1, GEOSRELATE_BNR_ENDPOINT: 2, GEOSRELATE_BNR_MULTIVALENT_ENDPOINT: 3, GEOSRELATE_BNR_MONOVALENT_ENDPOINT: 4 }, r5.GEOSValidFlags = { GEOSVALID_ALLOW_SELFTOUCHING_RING_FORMING_HOLE: 1 }, r5.GEOSVoronoiFlags = { GEOS_VORONOI_ONLY_EDGES: 1, GEOS_VORONOI_PRESERVE_ORDER: 2 }, r5.GEOSWKBByteOrders = { GEOS_WKB_XDR: 0, GEOS_WKB_NDR: 1 }, r5.GEOSWKBFlavors = { GEOS_WKB_EXTENDED: 1, GEOS_WKB_ISO: 2 }, r5.finishGEOS = null, r5.finishGEOS_r = e4.cwrap("finishGEOS_r", "null", ["number"]), r5.GEOS_finish_r = e4.cwrap("GEOS_finish_r", "null", ["number"]), r5.GEOS_getWKBByteOrder = null, r5.GEOS_getWKBByteOrder_r = e4.cwrap("GEOS_getWKBByteOrder_r", "number", ["number"]), r5.GEOS_getWKBOutputDims = null, r5.GEOS_getWKBOutputDims_r = e4.cwrap("GEOS_getWKBOutputDims_r", "number", ["number"]), r5.GEOS_init_r = e4.cwrap("GEOS_init_r", "number", []), r5.GEOS_interruptCancel = null, r5.GEOS_interruptRegisterCallback = null, r5.GEOS_interruptRequest = null, r5.GEOS_printDouble = null, r5.GEOS_setWKBByteOrder = null, r5.GEOS_setWKBByteOrder_r = e4.cwrap("GEOS_setWKBByteOrder_r", "number", ["number", "number"]), r5.GEOS_setWKBOutputDims = null, r5.GEOS_setWKBOutputDims_r = e4.cwrap("GEOS_setWKBOutputDims_r", "number", ["number", "number"]), r5.GEOSArea = null, r5.GEOSArea_r = e4.cwrap("GEOSArea_r", "number", ["number", "number", "number"]), r5.GEOSBoundary = null, r5.GEOSBoundary_r = e4.cwrap("GEOSBoundary_r", "number", ["number", "number"]), r5.GEOSBuffer = null, r5.GEOSBuffer_r = e4.cwrap("GEOSBuffer_r", "number", ["number", "number", "number", "number"]), r5.GEOSBufferParams_create = null, r5.GEOSBufferParams_create_r = e4.cwrap("GEOSBufferParams_create_r", "number", ["number"]), r5.GEOSBufferParams_destroy = null, r5.GEOSBufferParams_destroy_r = e4.cwrap("GEOSBufferParams_destroy_r", "null", ["number", "number"]), r5.GEOSBufferParams_setEndCapStyle = null, r5.GEOSBufferParams_setEndCapStyle_r = e4.cwrap("GEOSBufferParams_setEndCapStyle_r", "number", ["number", "number", "number"]), r5.GEOSBufferParams_setJoinStyle = null, r5.GEOSBufferParams_setJoinStyle_r = e4.cwrap("GEOSBufferParams_setJoinStyle_r", "number", ["number", "number", "number"]), r5.GEOSBufferParams_setMitreLimit = null, r5.GEOSBufferParams_setMitreLimit_r = e4.cwrap("GEOSBufferParams_setMitreLimit_r", "number", ["number", "number", "number"]), r5.GEOSBufferParams_setQuadrantSegments = null, r5.GEOSBufferParams_setQuadrantSegments_r = e4.cwrap("GEOSBufferParams_setQuadrantSegments_r", "number", ["number", "number", "number"]), r5.GEOSBufferParams_setSingleSided = null, r5.GEOSBufferParams_setSingleSided_r = e4.cwrap("GEOSBufferParams_setSingleSided_r", "number", ["number", "number", "number"]), r5.GEOSBufferWithParams = null, r5.GEOSBufferWithParams_r = e4.cwrap("GEOSBufferWithParams_r", "number", ["number", "number", "number", "number"]), r5.GEOSBufferWithStyle = null, r5.GEOSBufferWithStyle_r = e4.cwrap("GEOSBufferWithStyle_r", "number", ["number", "number", "number", "number", "number", "number", "number"]), r5.GEOSBuildArea = null, r5.GEOSBuildArea_r = e4.cwrap("GEOSBuildArea_r", "number", ["number", "number"]), r5.GEOSClipByRect = null, r5.GEOSClipByRect_r = e4.cwrap("GEOSClipByRect_r", "number", ["number", "number", "number", "number", "number", "number"]), r5.GEOSClusterDBSCAN = null, r5.GEOSClusterDBSCAN_r = e4.cwrap("GEOSClusterDBSCAN_r", "number", ["number", "number", "number", "number"]), r5.GEOSClusterEnvelopeDistance = null, r5.GEOSClusterEnvelopeDistance_r = e4.cwrap("GEOSClusterEnvelopeDistance_r", "number", ["number", "number", "number"]), r5.GEOSClusterEnvelopeIntersects = null, r5.GEOSClusterEnvelopeIntersects_r = e4.cwrap("GEOSClusterEnvelopeIntersects_r", "number", ["number", "number"]), r5.GEOSClusterGeometryDistance = null, r5.GEOSClusterGeometryDistance_r = e4.cwrap("GEOSClusterGeometryDistance_r", "number", ["number", "number", "number"]), r5.GEOSClusterGeometryIntersects = null, r5.GEOSClusterGeometryIntersects_r = e4.cwrap("GEOSClusterGeometryIntersects_r", "number", ["number", "number"]), r5.GEOSClusterInfo_destroy = null, r5.GEOSClusterInfo_destroy_r = e4.cwrap("GEOSClusterInfo_destroy_r", "null", ["number", "number"]), r5.GEOSClusterInfo_getClustersForInputs = null, r5.GEOSClusterInfo_getClustersForInputs_r = e4.cwrap("GEOSClusterInfo_getClustersForInputs_r", "number", ["number", "number"]), r5.GEOSClusterInfo_getClusterSize = null, r5.GEOSClusterInfo_getClusterSize_r = e4.cwrap("GEOSClusterInfo_getClusterSize_r", "number", ["number", "number", "number"]), r5.GEOSClusterInfo_getInputsForClusterN = null, r5.GEOSClusterInfo_getInputsForClusterN_r = e4.cwrap("GEOSClusterInfo_getInputsForClusterN_r", "number", ["number", "number", "number"]), r5.GEOSClusterInfo_getNumClusters = null, r5.GEOSClusterInfo_getNumClusters_r = e4.cwrap("GEOSClusterInfo_getNumClusters_r", "number", ["number", "number"]), r5.GEOSConcaveHull = null, r5.GEOSConcaveHull_r = e4.cwrap("GEOSConcaveHull_r", "number", ["number", "number", "number", "number"]), r5.GEOSConcaveHullByLength = null, r5.GEOSConcaveHullByLength_r = e4.cwrap("GEOSConcaveHullByLength_r", "number", ["number", "number", "number", "number"]), r5.GEOSConcaveHullOfPolygons = null, r5.GEOSConcaveHullOfPolygons_r = e4.cwrap("GEOSConcaveHullOfPolygons_r", "number", ["number", "number", "number", "number", "number"]), r5.GEOSConstrainedDelaunayTriangulation = null, r5.GEOSConstrainedDelaunayTriangulation_r = e4.cwrap("GEOSConstrainedDelaunayTriangulation_r", "number", ["number", "number"]), r5.GEOSContains = null, r5.GEOSContains_r = e4.cwrap("GEOSContains_r", "number", ["number", "number", "number"]), r5.GEOSContext_setCurveToLineParams_r = e4.cwrap("GEOSContext_setCurveToLineParams_r", "null", ["number", "number"]), r5.GEOSContext_setErrorHandler_r = e4.cwrap("GEOSContext_setErrorHandler_r", "number", ["number", "number"]), r5.GEOSContext_setErrorMessageHandler_r = e4.cwrap("GEOSContext_setErrorMessageHandler_r", "number", ["number", "number", "number"]), r5.GEOSContext_setInterruptCallback_r = e4.cwrap("GEOSContext_setInterruptCallback_r", "number", ["number", "number", "number"]), r5.GEOSContext_setLineToCurveParams_r = e4.cwrap("GEOSContext_setLineToCurveParams_r", "null", ["number", "number"]), r5.GEOSContext_setNoticeHandler_r = e4.cwrap("GEOSContext_setNoticeHandler_r", "number", ["number", "number"]), r5.GEOSContext_setNoticeMessageHandler_r = e4.cwrap("GEOSContext_setNoticeMessageHandler_r", "number", ["number", "number", "number"]), r5.GEOSContext_setProgressCallback_r = e4.cwrap("GEOSContext_setProgressCallback_r", "number", ["number", "number", "number"]), r5.GEOSConvexHull = null, r5.GEOSConvexHull_r = e4.cwrap("GEOSConvexHull_r", "number", ["number", "number"]), r5.GEOSCoordSeq_clone = null, r5.GEOSCoordSeq_clone_r = e4.cwrap("GEOSCoordSeq_clone_r", "number", ["number", "number"]), r5.GEOSCoordSeq_copyFromArrays = null, r5.GEOSCoordSeq_copyFromArrays_r = e4.cwrap("GEOSCoordSeq_copyFromArrays_r", "number", ["number", "number", "number", "number", "number", "number"]), r5.GEOSCoordSeq_copyFromBuffer = null, r5.GEOSCoordSeq_copyFromBuffer_r = e4.cwrap("GEOSCoordSeq_copyFromBuffer_r", "number", ["number", "number", "number", "number", "number"]), r5.GEOSCoordSeq_copyToArrays = null, r5.GEOSCoordSeq_copyToArrays_r = e4.cwrap("GEOSCoordSeq_copyToArrays_r", "number", ["number", "number", "number", "number", "number", "number"]), r5.GEOSCoordSeq_copyToBuffer = null, r5.GEOSCoordSeq_copyToBuffer_r = e4.cwrap("GEOSCoordSeq_copyToBuffer_r", "number", ["number", "number", "number", "number", "number"]), r5.GEOSCoordSeq_create = null, r5.GEOSCoordSeq_create_r = e4.cwrap("GEOSCoordSeq_create_r", "number", ["number", "number", "number"]), r5.GEOSCoordSeq_createWithDimensions = null, r5.GEOSCoordSeq_createWithDimensions_r = e4.cwrap("GEOSCoordSeq_createWithDimensions_r", "number", ["number", "number", "number", "number"]), r5.GEOSCoordSeq_destroy = null, r5.GEOSCoordSeq_destroy_r = e4.cwrap("GEOSCoordSeq_destroy_r", "null", ["number", "number"]), r5.GEOSCoordSeq_getDimensions = null, r5.GEOSCoordSeq_getDimensions_r = e4.cwrap("GEOSCoordSeq_getDimensions_r", "number", ["number", "number", "number"]), r5.GEOSCoordSeq_getM = null, r5.GEOSCoordSeq_getM_r = e4.cwrap("GEOSCoordSeq_getM_r", "number", ["number", "number", "number", "number"]), r5.GEOSCoordSeq_getOrdinate = null, r5.GEOSCoordSeq_getOrdinate_r = e4.cwrap("GEOSCoordSeq_getOrdinate_r", "number", ["number", "number", "number", "number", "number"]), r5.GEOSCoordSeq_getSize = null, r5.GEOSCoordSeq_getSize_r = e4.cwrap("GEOSCoordSeq_getSize_r", "number", ["number", "number", "number"]), r5.GEOSCoordSeq_getX = null, r5.GEOSCoordSeq_getX_r = e4.cwrap("GEOSCoordSeq_getX_r", "number", ["number", "number", "number", "number"]), r5.GEOSCoordSeq_getXY = null, r5.GEOSCoordSeq_getXY_r = e4.cwrap("GEOSCoordSeq_getXY_r", "number", ["number", "number", "number", "number", "number"]), r5.GEOSCoordSeq_getXYZ = null, r5.GEOSCoordSeq_getXYZ_r = e4.cwrap("GEOSCoordSeq_getXYZ_r", "number", ["number", "number", "number", "number", "number", "number"]), r5.GEOSCoordSeq_getY = null, r5.GEOSCoordSeq_getY_r = e4.cwrap("GEOSCoordSeq_getY_r", "number", ["number", "number", "number", "number"]), r5.GEOSCoordSeq_getZ = null, r5.GEOSCoordSeq_getZ_r = e4.cwrap("GEOSCoordSeq_getZ_r", "number", ["number", "number", "number", "number"]), r5.GEOSCoordSeq_hasM = null, r5.GEOSCoordSeq_hasM_r = e4.cwrap("GEOSCoordSeq_hasM_r", "number", ["number", "number"]), r5.GEOSCoordSeq_hasZ = null, r5.GEOSCoordSeq_hasZ_r = e4.cwrap("GEOSCoordSeq_hasZ_r", "number", ["number", "number"]), r5.GEOSCoordSeq_isCCW = null, r5.GEOSCoordSeq_isCCW_r = e4.cwrap("GEOSCoordSeq_isCCW_r", "number", ["number", "number", "number"]), r5.GEOSCoordSeq_setM = null, r5.GEOSCoordSeq_setM_r = e4.cwrap("GEOSCoordSeq_setM_r", "number", ["number", "number", "number", "number"]), r5.GEOSCoordSeq_setOrdinate = null, r5.GEOSCoordSeq_setOrdinate_r = e4.cwrap("GEOSCoordSeq_setOrdinate_r", "number", ["number", "number", "number", "number", "number"]), r5.GEOSCoordSeq_setX = null, r5.GEOSCoordSeq_setX_r = e4.cwrap("GEOSCoordSeq_setX_r", "number", ["number", "number", "number", "number"]), r5.GEOSCoordSeq_setXY = null, r5.GEOSCoordSeq_setXY_r = e4.cwrap("GEOSCoordSeq_setXY_r", "number", ["number", "number", "number", "number", "number"]), r5.GEOSCoordSeq_setXYZ = null, r5.GEOSCoordSeq_setXYZ_r = e4.cwrap("GEOSCoordSeq_setXYZ_r", "number", ["number", "number", "number", "number", "number", "number"]), r5.GEOSCoordSeq_setY = null, r5.GEOSCoordSeq_setY_r = e4.cwrap("GEOSCoordSeq_setY_r", "number", ["number", "number", "number", "number"]), r5.GEOSCoordSeq_setZ = null, r5.GEOSCoordSeq_setZ_r = e4.cwrap("GEOSCoordSeq_setZ_r", "number", ["number", "number", "number", "number"]), r5.GEOSCoverageClean = null, r5.GEOSCoverageClean_r = e4.cwrap("GEOSCoverageClean_r", "number", ["number", "number"]), r5.GEOSCoverageCleanParams_create = null, r5.GEOSCoverageCleanParams_create_r = e4.cwrap("GEOSCoverageCleanParams_create_r", "number", ["number"]), r5.GEOSCoverageCleanParams_destroy = null, r5.GEOSCoverageCleanParams_destroy_r = e4.cwrap("GEOSCoverageCleanParams_destroy_r", "null", ["number", "number"]), r5.GEOSCoverageCleanParams_setGapMaximumWidth = null, r5.GEOSCoverageCleanParams_setGapMaximumWidth_r = e4.cwrap("GEOSCoverageCleanParams_setGapMaximumWidth_r", "number", ["number", "number", "number"]), r5.GEOSCoverageCleanParams_setOverlapMergeStrategy = null, r5.GEOSCoverageCleanParams_setOverlapMergeStrategy_r = e4.cwrap("GEOSCoverageCleanParams_setOverlapMergeStrategy_r", "number", ["number", "number", "number"]), r5.GEOSCoverageCleanParams_setSnappingDistance = null, r5.GEOSCoverageCleanParams_setSnappingDistance_r = e4.cwrap("GEOSCoverageCleanParams_setSnappingDistance_r", "number", ["number", "number", "number"]), r5.GEOSCoverageCleanWithParams = null, r5.GEOSCoverageCleanWithParams_r = e4.cwrap("GEOSCoverageCleanWithParams_r", "number", ["number", "number", "number"]), r5.GEOSCoverageEdges = null, r5.GEOSCoverageEdges_r = e4.cwrap("GEOSCoverageEdges_r", "number", ["number", "number", "number"]), r5.GEOSCoverageIsValid = null, r5.GEOSCoverageIsValid_r = e4.cwrap("GEOSCoverageIsValid_r", "number", ["number", "number", "number", "number"]), r5.GEOSCoverageSimplifyVW = null, r5.GEOSCoverageSimplifyVW_r = e4.cwrap("GEOSCoverageSimplifyVW_r", "number", ["number", "number", "number", "number"]), r5.GEOSCoverageUnion = null, r5.GEOSCoverageUnion_r = e4.cwrap("GEOSCoverageUnion_r", "number", ["number", "number"]), r5.GEOSCoveredBy = null, r5.GEOSCoveredBy_r = e4.cwrap("GEOSCoveredBy_r", "number", ["number", "number", "number"]), r5.GEOSCovers = null, r5.GEOSCovers_r = e4.cwrap("GEOSCovers_r", "number", ["number", "number", "number"]), r5.GEOSCrosses = null, r5.GEOSCrosses_r = e4.cwrap("GEOSCrosses_r", "number", ["number", "number", "number"]), r5.GEOSCurveToLine = null, r5.GEOSCurveToLine_r = e4.cwrap("GEOSCurveToLine_r", "number", ["number", "number", "number"]), r5.GEOSCurveToLineParams_setMaxDeviation = null, r5.GEOSCurveToLineParams_setMaxDeviation_r = e4.cwrap("GEOSCurveToLineParams_setMaxDeviation_r", "number", ["number", "number", "number"]), r5.GEOSCurveToLineParams_setMaxStepDegrees = null, r5.GEOSCurveToLineParams_setMaxStepDegrees_r = e4.cwrap("GEOSCurveToLineParams_setMaxStepDegrees_r", "number", ["number", "number", "number"]), r5.GEOSDelaunayTriangulation = null, r5.GEOSDelaunayTriangulation_r = e4.cwrap("GEOSDelaunayTriangulation_r", "number", ["number", "number", "number", "number"]), r5.GEOSDensify = null, r5.GEOSDensify_r = e4.cwrap("GEOSDensify_r", "number", ["number", "number", "number"]), r5.GEOSDifference = null, r5.GEOSDifference_r = e4.cwrap("GEOSDifference_r", "number", ["number", "number", "number"]), r5.GEOSDifferencePrec = null, r5.GEOSDifferencePrec_r = e4.cwrap("GEOSDifferencePrec_r", "number", ["number", "number", "number", "number"]), r5.GEOSDisjoint = null, r5.GEOSDisjoint_r = e4.cwrap("GEOSDisjoint_r", "number", ["number", "number", "number"]), r5.GEOSDisjointSubsetUnion = null, r5.GEOSDisjointSubsetUnion_r = e4.cwrap("GEOSDisjointSubsetUnion_r", "number", ["number", "number"]), r5.GEOSDistance = null, r5.GEOSDistance_r = e4.cwrap("GEOSDistance_r", "number", ["number", "number", "number", "number"]), r5.GEOSDistanceIndexed = null, r5.GEOSDistanceIndexed_r = e4.cwrap("GEOSDistanceIndexed_r", "number", ["number", "number", "number", "number"]), r5.GEOSDistanceWithin = null, r5.GEOSDistanceWithin_r = e4.cwrap("GEOSDistanceWithin_r", "number", ["number", "number", "number", "number"]), r5.GEOSEnvelope = null, r5.GEOSEnvelope_r = e4.cwrap("GEOSEnvelope_r", "number", ["number", "number"]), r5.GEOSEquals = null, r5.GEOSEquals_r = e4.cwrap("GEOSEquals_r", "number", ["number", "number", "number"]), r5.GEOSEqualsExact = null, r5.GEOSEqualsExact_r = e4.cwrap("GEOSEqualsExact_r", "number", ["number", "number", "number", "number"]), r5.GEOSEqualsIdentical = null, r5.GEOSEqualsIdentical_r = e4.cwrap("GEOSEqualsIdentical_r", "number", ["number", "number", "number"]), r5.GEOSFrechetDistance = null, r5.GEOSFrechetDistance_r = e4.cwrap("GEOSFrechetDistance_r", "number", ["number", "number", "number", "number"]), r5.GEOSFrechetDistanceDensify = null, r5.GEOSFrechetDistanceDensify_r = e4.cwrap("GEOSFrechetDistanceDensify_r", "number", ["number", "number", "number", "number", "number"]), r5.GEOSFree = null, r5.GEOSFree_r = e4.cwrap("GEOSFree_r", "null", ["number", "number"]), r5.GEOSGeoJSONReader_create = null, r5.GEOSGeoJSONReader_create_r = e4.cwrap("GEOSGeoJSONReader_create_r", "number", ["number"]), r5.GEOSGeoJSONReader_destroy = null, r5.GEOSGeoJSONReader_destroy_r = e4.cwrap("GEOSGeoJSONReader_destroy_r", "null", ["number", "number"]), r5.GEOSGeoJSONReader_readGeometry = null, r5.GEOSGeoJSONReader_readGeometry_r = e4.cwrap("GEOSGeoJSONReader_readGeometry_r", "number", ["number", "number", "number"]), r5.GEOSGeoJSONWriter_create = null, r5.GEOSGeoJSONWriter_create_r = e4.cwrap("GEOSGeoJSONWriter_create_r", "number", ["number"]), r5.GEOSGeoJSONWriter_destroy = null, r5.GEOSGeoJSONWriter_destroy_r = e4.cwrap("GEOSGeoJSONWriter_destroy_r", "null", ["number", "number"]), r5.GEOSGeoJSONWriter_getOutputDimension = null, r5.GEOSGeoJSONWriter_getOutputDimension_r = e4.cwrap("GEOSGeoJSONWriter_getOutputDimension_r", "number", ["number", "number"]), r5.GEOSGeoJSONWriter_setOutputDimension = null, r5.GEOSGeoJSONWriter_setOutputDimension_r = e4.cwrap("GEOSGeoJSONWriter_setOutputDimension_r", "null", ["number", "number", "number"]), r5.GEOSGeoJSONWriter_writeGeometry = null, r5.GEOSGeoJSONWriter_writeGeometry_r = e4.cwrap("GEOSGeoJSONWriter_writeGeometry_r", "number", ["number", "number", "number", "number"]), r5.GEOSGeom_clone = null, r5.GEOSGeom_clone_r = e4.cwrap("GEOSGeom_clone_r", "number", ["number", "number"]), r5.GEOSGeom_createCircularString = null, r5.GEOSGeom_createCircularString_r = e4.cwrap("GEOSGeom_createCircularString_r", "number", ["number", "number"]), r5.GEOSGeom_createCollection = null, r5.GEOSGeom_createCollection_r = e4.cwrap("GEOSGeom_createCollection_r", "number", ["number", "number", "number", "number"]), r5.GEOSGeom_createCompoundCurve = null, r5.GEOSGeom_createCompoundCurve_r = e4.cwrap("GEOSGeom_createCompoundCurve_r", "number", ["number", "number", "number"]), r5.GEOSGeom_createCurvePolygon = null, r5.GEOSGeom_createCurvePolygon_r = e4.cwrap("GEOSGeom_createCurvePolygon_r", "number", ["number", "number", "number", "number"]), r5.GEOSGeom_createEmptyCircularString = null, r5.GEOSGeom_createEmptyCircularString_r = e4.cwrap("GEOSGeom_createEmptyCircularString_r", "number", ["number"]), r5.GEOSGeom_createEmptyCollection = null, r5.GEOSGeom_createEmptyCollection_r = e4.cwrap("GEOSGeom_createEmptyCollection_r", "number", ["number", "number"]), r5.GEOSGeom_createEmptyCompoundCurve = null, r5.GEOSGeom_createEmptyCompoundCurve_r = e4.cwrap("GEOSGeom_createEmptyCompoundCurve_r", "number", ["number"]), r5.GEOSGeom_createEmptyCurvePolygon = null, r5.GEOSGeom_createEmptyCurvePolygon_r = e4.cwrap("GEOSGeom_createEmptyCurvePolygon_r", "number", ["number"]), r5.GEOSGeom_createEmptyLineString = null, r5.GEOSGeom_createEmptyLineString_r = e4.cwrap("GEOSGeom_createEmptyLineString_r", "number", ["number"]), r5.GEOSGeom_createEmptyPoint = null, r5.GEOSGeom_createEmptyPoint_r = e4.cwrap("GEOSGeom_createEmptyPoint_r", "number", ["number"]), r5.GEOSGeom_createEmptyPolygon = null, r5.GEOSGeom_createEmptyPolygon_r = e4.cwrap("GEOSGeom_createEmptyPolygon_r", "number", ["number"]), r5.GEOSGeom_createLinearRing = null, r5.GEOSGeom_createLinearRing_r = e4.cwrap("GEOSGeom_createLinearRing_r", "number", ["number", "number"]), r5.GEOSGeom_createLineString = null, r5.GEOSGeom_createLineString_r = e4.cwrap("GEOSGeom_createLineString_r", "number", ["number", "number"]), r5.GEOSGeom_createPoint = null, r5.GEOSGeom_createPoint_r = e4.cwrap("GEOSGeom_createPoint_r", "number", ["number", "number"]), r5.GEOSGeom_createPointFromXY = null, r5.GEOSGeom_createPointFromXY_r = e4.cwrap("GEOSGeom_createPointFromXY_r", "number", ["number", "number", "number"]), r5.GEOSGeom_createPolygon = null, r5.GEOSGeom_createPolygon_r = e4.cwrap("GEOSGeom_createPolygon_r", "number", ["number", "number", "number", "number"]), r5.GEOSGeom_createRectangle = null, r5.GEOSGeom_createRectangle_r = e4.cwrap("GEOSGeom_createRectangle_r", "number", ["number", "number", "number", "number", "number"]), r5.GEOSGeom_destroy = null, r5.GEOSGeom_destroy_r = e4.cwrap("GEOSGeom_destroy_r", "null", ["number", "number"]), r5.GEOSGeom_extractUniquePoints = null, r5.GEOSGeom_extractUniquePoints_r = e4.cwrap("GEOSGeom_extractUniquePoints_r", "number", ["number", "number"]), r5.GEOSGeom_getCoordinateDimension = null, r5.GEOSGeom_getCoordinateDimension_r = e4.cwrap("GEOSGeom_getCoordinateDimension_r", "number", ["number", "number"]), r5.GEOSGeom_getCoordSeq = null, r5.GEOSGeom_getCoordSeq_r = e4.cwrap("GEOSGeom_getCoordSeq_r", "number", ["number", "number"]), r5.GEOSGeom_getDimensions = null, r5.GEOSGeom_getDimensions_r = e4.cwrap("GEOSGeom_getDimensions_r", "number", ["number", "number"]), r5.GEOSGeom_getExtent = null, r5.GEOSGeom_getExtent_r = e4.cwrap("GEOSGeom_getExtent_r", "number", ["number", "number", "number", "number", "number", "number"]), r5.GEOSGeom_getPrecision = null, r5.GEOSGeom_getPrecision_r = e4.cwrap("GEOSGeom_getPrecision_r", "number", ["number", "number"]), r5.GEOSGeom_getUserData = null, r5.GEOSGeom_getUserData_r = e4.cwrap("GEOSGeom_getUserData_r", "number", ["number", "number"]), r5.GEOSGeom_getXMax = null, r5.GEOSGeom_getXMax_r = e4.cwrap("GEOSGeom_getXMax_r", "number", ["number", "number", "number"]), r5.GEOSGeom_getXMin = null, r5.GEOSGeom_getXMin_r = e4.cwrap("GEOSGeom_getXMin_r", "number", ["number", "number", "number"]), r5.GEOSGeom_getYMax = null, r5.GEOSGeom_getYMax_r = e4.cwrap("GEOSGeom_getYMax_r", "number", ["number", "number", "number"]), r5.GEOSGeom_getYMin = null, r5.GEOSGeom_getYMin_r = e4.cwrap("GEOSGeom_getYMin_r", "number", ["number", "number", "number"]), r5.GEOSGeom_releaseCollection = null, r5.GEOSGeom_releaseCollection_r = e4.cwrap("GEOSGeom_releaseCollection_r", "number", ["number", "number", "number"]), r5.GEOSGeom_setPrecision = null, r5.GEOSGeom_setPrecision_r = e4.cwrap("GEOSGeom_setPrecision_r", "number", ["number", "number", "number", "number"]), r5.GEOSGeom_setUserData = null, r5.GEOSGeom_setUserData_r = e4.cwrap("GEOSGeom_setUserData_r", "null", ["number", "number", "number"]), r5.GEOSGeom_transformXY = null, r5.GEOSGeom_transformXY_r = e4.cwrap("GEOSGeom_transformXY_r", "number", ["number", "number", "number", "number"]), r5.GEOSGeom_transformXYZ = null, r5.GEOSGeom_transformXYZ_r = e4.cwrap("GEOSGeom_transformXYZ_r", "number", ["number", "number", "number", "number"]), r5.GEOSGeomFromHEX_buf = null, r5.GEOSGeomFromHEX_buf_r = e4.cwrap("GEOSGeomFromHEX_buf_r", "number", ["number", "number", "number"]), r5.GEOSGeomFromWKB_buf = null, r5.GEOSGeomFromWKB_buf_r = e4.cwrap("GEOSGeomFromWKB_buf_r", "number", ["number", "number", "number"]), r5.GEOSGeomFromWKT = null, r5.GEOSGeomFromWKT_r = e4.cwrap("GEOSGeomFromWKT_r", "number", ["number", "number"]), r5.GEOSGeomGetEndPoint = null, r5.GEOSGeomGetEndPoint_r = e4.cwrap("GEOSGeomGetEndPoint_r", "number", ["number", "number"]), r5.GEOSGeomGetLength = null, r5.GEOSGeomGetLength_r = e4.cwrap("GEOSGeomGetLength_r", "number", ["number", "number", "number"]), r5.GEOSGeomGetM = null, r5.GEOSGeomGetM_r = e4.cwrap("GEOSGeomGetM_r", "number", ["number", "number", "number"]), r5.GEOSGeomGetNumPoints = null, r5.GEOSGeomGetNumPoints_r = e4.cwrap("GEOSGeomGetNumPoints_r", "number", ["number", "number"]), r5.GEOSGeomGetPointN = null, r5.GEOSGeomGetPointN_r = e4.cwrap("GEOSGeomGetPointN_r", "number", ["number", "number", "number"]), r5.GEOSGeomGetStartPoint = null, r5.GEOSGeomGetStartPoint_r = e4.cwrap("GEOSGeomGetStartPoint_r", "number", ["number", "number"]), r5.GEOSGeomGetX = null, r5.GEOSGeomGetX_r = e4.cwrap("GEOSGeomGetX_r", "number", ["number", "number", "number"]), r5.GEOSGeomGetY = null, r5.GEOSGeomGetY_r = e4.cwrap("GEOSGeomGetY_r", "number", ["number", "number", "number"]), r5.GEOSGeomGetZ = null, r5.GEOSGeomGetZ_r = e4.cwrap("GEOSGeomGetZ_r", "number", ["number", "number", "number"]), r5.GEOSGeomToHEX_buf = null, r5.GEOSGeomToHEX_buf_r = e4.cwrap("GEOSGeomToHEX_buf_r", "number", ["number", "number", "number"]), r5.GEOSGeomToWKB_buf = null, r5.GEOSGeomToWKB_buf_r = e4.cwrap("GEOSGeomToWKB_buf_r", "number", ["number", "number", "number"]), r5.GEOSGeomToWKT = null, r5.GEOSGeomToWKT_r = e4.cwrap("GEOSGeomToWKT_r", "number", ["number", "number"]), r5.GEOSGeomType = null, r5.GEOSGeomType_r = e4.cwrap("GEOSGeomType_r", "number", ["number", "number"]), r5.GEOSGeomTypeId = null, r5.GEOSGeomTypeId_r = e4.cwrap("GEOSGeomTypeId_r", "number", ["number", "number"]), r5.GEOSGetCentroid = null, r5.GEOSGetCentroid_r = e4.cwrap("GEOSGetCentroid_r", "number", ["number", "number"]), r5.GEOSGetCurveN = null, r5.GEOSGetCurveN_r = e4.cwrap("GEOSGetCurveN_r", "number", ["number", "number", "number"]), r5.GEOSGetExteriorRing = null, r5.GEOSGetExteriorRing_r = e4.cwrap("GEOSGetExteriorRing_r", "number", ["number", "number"]), r5.GEOSGetGeometryN = null, r5.GEOSGetGeometryN_r = e4.cwrap("GEOSGetGeometryN_r", "number", ["number", "number", "number"]), r5.GEOSGetInteriorRingN = null, r5.GEOSGetInteriorRingN_r = e4.cwrap("GEOSGetInteriorRingN_r", "number", ["number", "number", "number"]), r5.GEOSGetNumCoordinates = null, r5.GEOSGetNumCoordinates_r = e4.cwrap("GEOSGetNumCoordinates_r", "number", ["number", "number"]), r5.GEOSGetNumCurves = null, r5.GEOSGetNumCurves_r = e4.cwrap("GEOSGetNumCurves_r", "number", ["number", "number"]), r5.GEOSGetNumGeometries = null, r5.GEOSGetNumGeometries_r = e4.cwrap("GEOSGetNumGeometries_r", "number", ["number", "number"]), r5.GEOSGetNumInteriorRings = null, r5.GEOSGetNumInteriorRings_r = e4.cwrap("GEOSGetNumInteriorRings_r", "number", ["number", "number"]), r5.GEOSGetSRID = null, r5.GEOSGetSRID_r = e4.cwrap("GEOSGetSRID_r", "number", ["number", "number"]), r5.GEOSGridIntersectionFractions = null, r5.GEOSGridIntersectionFractions_r = e4.cwrap("GEOSGridIntersectionFractions_r", "number", ["number", "number", "number", "number", "number", "number", "number", "number", "number"]), r5.GEOSHasM = null, r5.GEOSHasM_r = e4.cwrap("GEOSHasM_r", "number", ["number", "number"]), r5.GEOSHasZ = null, r5.GEOSHasZ_r = e4.cwrap("GEOSHasZ_r", "number", ["number", "number"]), r5.GEOSHausdorffDistance = null, r5.GEOSHausdorffDistance_r = e4.cwrap("GEOSHausdorffDistance_r", "number", ["number", "number", "number", "number"]), r5.GEOSHausdorffDistanceDensify = null, r5.GEOSHausdorffDistanceDensify_r = e4.cwrap("GEOSHausdorffDistanceDensify_r", "number", ["number", "number", "number", "number", "number"]), r5.GEOSHausdorffDistanceDensifyWithPoints = null, r5.GEOSHausdorffDistanceDensifyWithPoints_r = e4.cwrap("GEOSHausdorffDistanceDensifyWithPoints_r", "number", ["number", "number", "number", "number", "number", "number", "number", "number", "number"]), r5.GEOSHausdorffDistanceWithPoints = null, r5.GEOSHausdorffDistanceWithPoints_r = e4.cwrap("GEOSHausdorffDistanceWithPoints_r", "number", ["number", "number", "number", "number", "number", "number", "number", "number"]), r5.GEOSHilbertCode = null, r5.GEOSHilbertCode_r = e4.cwrap("GEOSHilbertCode_r", "number", ["number", "number", "number", "number", "number"]), r5.GEOSInterpolate = null, r5.GEOSInterpolate_r = e4.cwrap("GEOSInterpolate_r", "number", ["number", "number", "number"]), r5.GEOSInterpolateNormalized = null, r5.GEOSInterpolateNormalized_r = e4.cwrap("GEOSInterpolateNormalized_r", "number", ["number", "number", "number"]), r5.GEOSIntersection = null, r5.GEOSIntersection_r = e4.cwrap("GEOSIntersection_r", "number", ["number", "number", "number"]), r5.GEOSIntersectionPrec = null, r5.GEOSIntersectionPrec_r = e4.cwrap("GEOSIntersectionPrec_r", "number", ["number", "number", "number", "number"]), r5.GEOSIntersects = null, r5.GEOSIntersects_r = e4.cwrap("GEOSIntersects_r", "number", ["number", "number", "number"]), r5.GEOSisClosed = null, r5.GEOSisClosed_r = e4.cwrap("GEOSisClosed_r", "number", ["number", "number"]), r5.GEOSisEmpty = null, r5.GEOSisEmpty_r = e4.cwrap("GEOSisEmpty_r", "number", ["number", "number"]), r5.GEOSisRing = null, r5.GEOSisRing_r = e4.cwrap("GEOSisRing_r", "number", ["number", "number"]), r5.GEOSisSimple = null, r5.GEOSisSimple_r = e4.cwrap("GEOSisSimple_r", "number", ["number", "number"]), r5.GEOSisSimpleDetail = null, r5.GEOSisSimpleDetail_r = e4.cwrap("GEOSisSimpleDetail_r", "number", ["number", "number", "number", "number"]), r5.GEOSisValid = null, r5.GEOSisValid_r = e4.cwrap("GEOSisValid_r", "number", ["number", "number"]), r5.GEOSisValidDetail = null, r5.GEOSisValidDetail_r = e4.cwrap("GEOSisValidDetail_r", "number", ["number", "number", "number", "number", "number"]), r5.GEOSisValidReason = null, r5.GEOSisValidReason_r = e4.cwrap("GEOSisValidReason_r", "number", ["number", "number"]), r5.GEOSLargestEmptyCircle = null, r5.GEOSLargestEmptyCircle_r = e4.cwrap("GEOSLargestEmptyCircle_r", "number", ["number", "number", "number", "number"]), r5.GEOSLength = null, r5.GEOSLength_r = e4.cwrap("GEOSLength_r", "number", ["number", "number", "number"]), r5.GEOSLineMerge = null, r5.GEOSLineMerge_r = e4.cwrap("GEOSLineMerge_r", "number", ["number", "number"]), r5.GEOSLineMergeDirected = null, r5.GEOSLineMergeDirected_r = e4.cwrap("GEOSLineMergeDirected_r", "number", ["number", "number"]), r5.GEOSLineSubstring = null, r5.GEOSLineSubstring_r = e4.cwrap("GEOSLineSubstring_r", "number", ["number", "number", "number", "number"]), r5.GEOSLineToCurve = null, r5.GEOSLineToCurve_r = e4.cwrap("GEOSLineToCurve_r", "number", ["number", "number", "number"]), r5.GEOSLineToCurveParams_setMaxAngleDifferenceDegrees = null, r5.GEOSLineToCurveParams_setMaxAngleDifferenceDegrees_r = e4.cwrap("GEOSLineToCurveParams_setMaxAngleDifferenceDegrees_r", "number", ["number", "number", "number"]), r5.GEOSLineToCurveParams_setMaxStepDegrees = null, r5.GEOSLineToCurveParams_setMaxStepDegrees_r = e4.cwrap("GEOSLineToCurveParams_setMaxStepDegrees_r", "number", ["number", "number", "number"]), r5.GEOSLineToCurveParams_setRadiusTolerance = null, r5.GEOSLineToCurveParams_setRadiusTolerance_r = e4.cwrap("GEOSLineToCurveParams_setRadiusTolerance_r", "number", ["number", "number", "number"]), r5.GEOSMakeValid = null, r5.GEOSMakeValid_r = e4.cwrap("GEOSMakeValid_r", "number", ["number", "number"]), r5.GEOSMakeValidParams_create = null, r5.GEOSMakeValidParams_create_r = e4.cwrap("GEOSMakeValidParams_create_r", "number", ["number"]), r5.GEOSMakeValidParams_destroy = null, r5.GEOSMakeValidParams_destroy_r = e4.cwrap("GEOSMakeValidParams_destroy_r", "null", ["number", "number"]), r5.GEOSMakeValidParams_setKeepCollapsed = null, r5.GEOSMakeValidParams_setKeepCollapsed_r = e4.cwrap("GEOSMakeValidParams_setKeepCollapsed_r", "number", ["number", "number", "number"]), r5.GEOSMakeValidParams_setMethod = null, r5.GEOSMakeValidParams_setMethod_r = e4.cwrap("GEOSMakeValidParams_setMethod_r", "number", ["number", "number", "number"]), r5.GEOSMakeValidWithParams = null, r5.GEOSMakeValidWithParams_r = e4.cwrap("GEOSMakeValidWithParams_r", "number", ["number", "number", "number"]), r5.GEOSMaximumInscribedCircle = null, r5.GEOSMaximumInscribedCircle_r = e4.cwrap("GEOSMaximumInscribedCircle_r", "number", ["number", "number", "number"]), r5.GEOSMinimumBoundingCircle = null, r5.GEOSMinimumBoundingCircle_r = e4.cwrap("GEOSMinimumBoundingCircle_r", "number", ["number", "number", "number", "number"]), r5.GEOSMinimumClearance = null, r5.GEOSMinimumClearance_r = e4.cwrap("GEOSMinimumClearance_r", "number", ["number", "number", "number"]), r5.GEOSMinimumClearanceLine = null, r5.GEOSMinimumClearanceLine_r = e4.cwrap("GEOSMinimumClearanceLine_r", "number", ["number", "number"]), r5.GEOSMinimumRotatedRectangle = null, r5.GEOSMinimumRotatedRectangle_r = e4.cwrap("GEOSMinimumRotatedRectangle_r", "number", ["number", "number"]), r5.GEOSMinimumSpanningTree = null, r5.GEOSMinimumSpanningTree_r = e4.cwrap("GEOSMinimumSpanningTree_r", "number", ["number", "number", "number"]), r5.GEOSMinimumWidth = null, r5.GEOSMinimumWidth_r = e4.cwrap("GEOSMinimumWidth_r", "number", ["number", "number"]), r5.GEOSNearestPoints = null, r5.GEOSNearestPoints_r = e4.cwrap("GEOSNearestPoints_r", "number", ["number", "number", "number"]), r5.GEOSNode = null, r5.GEOSNode_r = e4.cwrap("GEOSNode_r", "number", ["number", "number"]), r5.GEOSNormalize = null, r5.GEOSNormalize_r = e4.cwrap("GEOSNormalize_r", "number", ["number", "number"]), r5.GEOSOffsetCurve = null, r5.GEOSOffsetCurve_r = e4.cwrap("GEOSOffsetCurve_r", "number", ["number", "number", "number", "number", "number", "number"]), r5.GEOSOrientationIndex = null, r5.GEOSOrientationIndex_r = e4.cwrap("GEOSOrientationIndex_r", "number", ["number", "number", "number", "number", "number", "number", "number"]), r5.GEOSOrientPolygons = null, r5.GEOSOrientPolygons_r = e4.cwrap("GEOSOrientPolygons_r", "number", ["number", "number", "number"]), r5.GEOSOverlaps = null, r5.GEOSOverlaps_r = e4.cwrap("GEOSOverlaps_r", "number", ["number", "number", "number"]), r5.GEOSPointOnSurface = null, r5.GEOSPointOnSurface_r = e4.cwrap("GEOSPointOnSurface_r", "number", ["number", "number"]), r5.GEOSPolygonHullSimplify = null, r5.GEOSPolygonHullSimplify_r = e4.cwrap("GEOSPolygonHullSimplify_r", "number", ["number", "number", "number", "number"]), r5.GEOSPolygonHullSimplifyMode = null, r5.GEOSPolygonHullSimplifyMode_r = e4.cwrap("GEOSPolygonHullSimplifyMode_r", "number", ["number", "number", "number", "number", "number"]), r5.GEOSPolygonize = null, r5.GEOSPolygonize_full = null, r5.GEOSPolygonize_full_r = e4.cwrap("GEOSPolygonize_full_r", "number", ["number", "number", "number", "number", "number"]), r5.GEOSPolygonize_r = e4.cwrap("GEOSPolygonize_r", "number", ["number", "number", "number"]), r5.GEOSPolygonize_valid = null, r5.GEOSPolygonize_valid_r = e4.cwrap("GEOSPolygonize_valid_r", "number", ["number", "number", "number"]), r5.GEOSPolygonizer_getCutEdges = null, r5.GEOSPolygonizer_getCutEdges_r = e4.cwrap("GEOSPolygonizer_getCutEdges_r", "number", ["number", "number", "number"]), r5.GEOSPrepare = null, r5.GEOSPrepare_r = e4.cwrap("GEOSPrepare_r", "number", ["number", "number"]), r5.GEOSPreparedContains = null, r5.GEOSPreparedContains_r = e4.cwrap("GEOSPreparedContains_r", "number", ["number", "number", "number"]), r5.GEOSPreparedContainsProperly = null, r5.GEOSPreparedContainsProperly_r = e4.cwrap("GEOSPreparedContainsProperly_r", "number", ["number", "number", "number"]), r5.GEOSPreparedContainsXY = null, r5.GEOSPreparedContainsXY_r = e4.cwrap("GEOSPreparedContainsXY_r", "number", ["number", "number", "number", "number"]), r5.GEOSPreparedCoveredBy = null, r5.GEOSPreparedCoveredBy_r = e4.cwrap("GEOSPreparedCoveredBy_r", "number", ["number", "number", "number"]), r5.GEOSPreparedCovers = null, r5.GEOSPreparedCovers_r = e4.cwrap("GEOSPreparedCovers_r", "number", ["number", "number", "number"]), r5.GEOSPreparedCrosses = null, r5.GEOSPreparedCrosses_r = e4.cwrap("GEOSPreparedCrosses_r", "number", ["number", "number", "number"]), r5.GEOSPreparedDisjoint = null, r5.GEOSPreparedDisjoint_r = e4.cwrap("GEOSPreparedDisjoint_r", "number", ["number", "number", "number"]), r5.GEOSPreparedDistance = null, r5.GEOSPreparedDistance_r = e4.cwrap("GEOSPreparedDistance_r", "number", ["number", "number", "number", "number"]), r5.GEOSPreparedDistanceWithin = null, r5.GEOSPreparedDistanceWithin_r = e4.cwrap("GEOSPreparedDistanceWithin_r", "number", ["number", "number", "number", "number"]), r5.GEOSPreparedGeom_destroy = null, r5.GEOSPreparedGeom_destroy_r = e4.cwrap("GEOSPreparedGeom_destroy_r", "null", ["number", "number"]), r5.GEOSPreparedIntersects = null, r5.GEOSPreparedIntersects_r = e4.cwrap("GEOSPreparedIntersects_r", "number", ["number", "number", "number"]), r5.GEOSPreparedIntersectsXY = null, r5.GEOSPreparedIntersectsXY_r = e4.cwrap("GEOSPreparedIntersectsXY_r", "number", ["number", "number", "number", "number"]), r5.GEOSPreparedNearestPoints = null, r5.GEOSPreparedNearestPoints_r = e4.cwrap("GEOSPreparedNearestPoints_r", "number", ["number", "number", "number"]), r5.GEOSPreparedOverlaps = null, r5.GEOSPreparedOverlaps_r = e4.cwrap("GEOSPreparedOverlaps_r", "number", ["number", "number", "number"]), r5.GEOSPreparedRelate = null, r5.GEOSPreparedRelate_r = e4.cwrap("GEOSPreparedRelate_r", "number", ["number", "number", "number"]), r5.GEOSPreparedRelatePattern = null, r5.GEOSPreparedRelatePattern_r = e4.cwrap("GEOSPreparedRelatePattern_r", "number", ["number", "number", "number", "number"]), r5.GEOSPreparedTouches = null, r5.GEOSPreparedTouches_r = e4.cwrap("GEOSPreparedTouches_r", "number", ["number", "number", "number"]), r5.GEOSPreparedWithin = null, r5.GEOSPreparedWithin_r = e4.cwrap("GEOSPreparedWithin_r", "number", ["number", "number", "number"]), r5.GEOSProject = null, r5.GEOSProject_r = e4.cwrap("GEOSProject_r", "number", ["number", "number", "number"]), r5.GEOSProjectNormalized = null, r5.GEOSProjectNormalized_r = e4.cwrap("GEOSProjectNormalized_r", "number", ["number", "number", "number"]), r5.GEOSRelate = null, r5.GEOSRelate_r = e4.cwrap("GEOSRelate_r", "number", ["number", "number", "number"]), r5.GEOSRelateBoundaryNodeRule = null, r5.GEOSRelateBoundaryNodeRule_r = e4.cwrap("GEOSRelateBoundaryNodeRule_r", "number", ["number", "number", "number", "number"]), r5.GEOSRelatePattern = null, r5.GEOSRelatePattern_r = e4.cwrap("GEOSRelatePattern_r", "number", ["number", "number", "number", "number"]), r5.GEOSRelatePatternMatch = null, r5.GEOSRelatePatternMatch_r = e4.cwrap("GEOSRelatePatternMatch_r", "number", ["number", "number", "number"]), r5.GEOSRemoveRepeatedPoints = null, r5.GEOSRemoveRepeatedPoints_r = e4.cwrap("GEOSRemoveRepeatedPoints_r", "number", ["number", "number", "number"]), r5.GEOSReverse = null, r5.GEOSReverse_r = e4.cwrap("GEOSReverse_r", "number", ["number", "number"]), r5.GEOSSegmentIntersection = null, r5.GEOSSegmentIntersection_r = e4.cwrap("GEOSSegmentIntersection_r", "number", ["number", "number", "number", "number", "number", "number", "number", "number", "number", "number", "number"]), r5.GEOSSetSRID = null, r5.GEOSSetSRID_r = e4.cwrap("GEOSSetSRID_r", "null", ["number", "number", "number"]), r5.GEOSSharedPaths = null, r5.GEOSSharedPaths_r = e4.cwrap("GEOSSharedPaths_r", "number", ["number", "number", "number"]), r5.GEOSSimplify = null, r5.GEOSSimplify_r = e4.cwrap("GEOSSimplify_r", "number", ["number", "number", "number"]), r5.GEOSSingleSidedBuffer = null, r5.GEOSSingleSidedBuffer_r = e4.cwrap("GEOSSingleSidedBuffer_r", "number", ["number", "number", "number", "number", "number", "number", "number"]), r5.GEOSSnap = null, r5.GEOSSnap_r = e4.cwrap("GEOSSnap_r", "number", ["number", "number", "number", "number"]), r5.GEOSSplit = null, r5.GEOSSplit_r = e4.cwrap("GEOSSplit_r", "number", ["number", "number", "number"]), r5.GEOSSTRtree_build = null, r5.GEOSSTRtree_build_r = e4.cwrap("GEOSSTRtree_build_r", "number", ["number", "number"]), r5.GEOSSTRtree_create = null, r5.GEOSSTRtree_create_r = e4.cwrap("GEOSSTRtree_create_r", "number", ["number", "number"]), r5.GEOSSTRtree_destroy = null, r5.GEOSSTRtree_destroy_r = e4.cwrap("GEOSSTRtree_destroy_r", "null", ["number", "number"]), r5.GEOSSTRtree_insert = null, r5.GEOSSTRtree_insert_r = e4.cwrap("GEOSSTRtree_insert_r", "null", ["number", "number", "number", "number"]), r5.GEOSSTRtree_iterate = null, r5.GEOSSTRtree_iterate_r = e4.cwrap("GEOSSTRtree_iterate_r", "null", ["number", "number", "number", "number"]), r5.GEOSSTRtree_nearest = null, r5.GEOSSTRtree_nearest_generic = null, r5.GEOSSTRtree_nearest_generic_r = e4.cwrap("GEOSSTRtree_nearest_generic_r", "number", ["number", "number", "number", "number", "number", "number"]), r5.GEOSSTRtree_nearest_r = e4.cwrap("GEOSSTRtree_nearest_r", "number", ["number", "number", "number"]), r5.GEOSSTRtree_query = null, r5.GEOSSTRtree_query_r = e4.cwrap("GEOSSTRtree_query_r", "null", ["number", "number", "number", "number", "number"]), r5.GEOSSTRtree_remove = null, r5.GEOSSTRtree_remove_r = e4.cwrap("GEOSSTRtree_remove_r", "number", ["number", "number", "number", "number"]), r5.GEOSSubdivideByGrid = null, r5.GEOSSubdivideByGrid_r = e4.cwrap("GEOSSubdivideByGrid_r", "number", ["number", "number", "number", "number", "number", "number", "number", "number", "number"]), r5.GEOSSymDifference = null, r5.GEOSSymDifference_r = e4.cwrap("GEOSSymDifference_r", "number", ["number", "number", "number"]), r5.GEOSSymDifferencePrec = null, r5.GEOSSymDifferencePrec_r = e4.cwrap("GEOSSymDifferencePrec_r", "number", ["number", "number", "number", "number"]), r5.GEOSTopologyPreserveSimplify = null, r5.GEOSTopologyPreserveSimplify_r = e4.cwrap("GEOSTopologyPreserveSimplify_r", "number", ["number", "number", "number"]), r5.GEOSTouches = null, r5.GEOSTouches_r = e4.cwrap("GEOSTouches_r", "number", ["number", "number", "number"]), r5.GEOSUnaryUnion = null, r5.GEOSUnaryUnion_r = e4.cwrap("GEOSUnaryUnion_r", "number", ["number", "number"]), r5.GEOSUnaryUnionPrec = null, r5.GEOSUnaryUnionPrec_r = e4.cwrap("GEOSUnaryUnionPrec_r", "number", ["number", "number", "number"]), r5.GEOSUnion = null, r5.GEOSUnion_r = e4.cwrap("GEOSUnion_r", "number", ["number", "number", "number"]), r5.GEOSUnionCascaded = null, r5.GEOSUnionCascaded_r = e4.cwrap("GEOSUnionCascaded_r", "number", ["number", "number"]), r5.GEOSUnionPrec = null, r5.GEOSUnionPrec_r = e4.cwrap("GEOSUnionPrec_r", "number", ["number", "number", "number", "number"]), r5.GEOSversion = e4.cwrap("GEOSversion", "string", []), r5.GEOSVoronoiDiagram = null, r5.GEOSVoronoiDiagram_r = e4.cwrap("GEOSVoronoiDiagram_r", "number", ["number", "number", "number", "number", "number"]), r5.GEOSWithin = null, r5.GEOSWithin_r = e4.cwrap("GEOSWithin_r", "number", ["number", "number", "number"]), r5.GEOSWKBReader_create = null, r5.GEOSWKBReader_create_r = e4.cwrap("GEOSWKBReader_create_r", "number", ["number"]), r5.GEOSWKBReader_destroy = null, r5.GEOSWKBReader_destroy_r = e4.cwrap("GEOSWKBReader_destroy_r", "null", ["number", "number"]), r5.GEOSWKBReader_read = null, r5.GEOSWKBReader_read_r = e4.cwrap("GEOSWKBReader_read_r", "number", ["number", "number", "number", "number"]), r5.GEOSWKBReader_readHEX = null, r5.GEOSWKBReader_readHEX_r = e4.cwrap("GEOSWKBReader_readHEX_r", "number", ["number", "number", "number", "number"]), r5.GEOSWKBReader_setFixStructure = null, r5.GEOSWKBReader_setFixStructure_r = e4.cwrap("GEOSWKBReader_setFixStructure_r", "null", ["number", "number", "number"]), r5.GEOSWKBWriter_create = null, r5.GEOSWKBWriter_create_r = e4.cwrap("GEOSWKBWriter_create_r", "number", ["number"]), r5.GEOSWKBWriter_destroy = null, r5.GEOSWKBWriter_destroy_r = e4.cwrap("GEOSWKBWriter_destroy_r", "null", ["number", "number"]), r5.GEOSWKBWriter_getByteOrder = null, r5.GEOSWKBWriter_getByteOrder_r = e4.cwrap("GEOSWKBWriter_getByteOrder_r", "number", ["number", "number"]), r5.GEOSWKBWriter_getFlavor = null, r5.GEOSWKBWriter_getFlavor_r = e4.cwrap("GEOSWKBWriter_getFlavor_r", "number", ["number", "number"]), r5.GEOSWKBWriter_getIncludeSRID = null, r5.GEOSWKBWriter_getIncludeSRID_r = e4.cwrap("GEOSWKBWriter_getIncludeSRID_r", "number", ["number", "number"]), r5.GEOSWKBWriter_getOutputDimension = null, r5.GEOSWKBWriter_getOutputDimension_r = e4.cwrap("GEOSWKBWriter_getOutputDimension_r", "number", ["number", "number"]), r5.GEOSWKBWriter_setByteOrder = null, r5.GEOSWKBWriter_setByteOrder_r = e4.cwrap("GEOSWKBWriter_setByteOrder_r", "null", ["number", "number", "number"]), r5.GEOSWKBWriter_setFlavor = null, r5.GEOSWKBWriter_setFlavor_r = e4.cwrap("GEOSWKBWriter_setFlavor_r", "null", ["number", "number", "number"]), r5.GEOSWKBWriter_setIncludeSRID = null, r5.GEOSWKBWriter_setIncludeSRID_r = e4.cwrap("GEOSWKBWriter_setIncludeSRID_r", "null", ["number", "number", "number"]), r5.GEOSWKBWriter_setOutputDimension = null, r5.GEOSWKBWriter_setOutputDimension_r = e4.cwrap("GEOSWKBWriter_setOutputDimension_r", "null", ["number", "number", "number"]), r5.GEOSWKBWriter_write = null, r5.GEOSWKBWriter_write_r = e4.cwrap("GEOSWKBWriter_write_r", "number", ["number", "number", "number", "number"]), r5.GEOSWKBWriter_writeHEX = null, r5.GEOSWKBWriter_writeHEX_r = e4.cwrap("GEOSWKBWriter_writeHEX_r", "number", ["number", "number", "number", "number"]), r5.GEOSWKTReader_create = null, r5.GEOSWKTReader_create_r = e4.cwrap("GEOSWKTReader_create_r", "number", ["number"]), r5.GEOSWKTReader_destroy = null, r5.GEOSWKTReader_destroy_r = e4.cwrap("GEOSWKTReader_destroy_r", "null", ["number", "number"]), r5.GEOSWKTReader_read = null, r5.GEOSWKTReader_read_r = e4.cwrap("GEOSWKTReader_read_r", "number", ["number", "number", "number"]), r5.GEOSWKTReader_setFixStructure = null, r5.GEOSWKTReader_setFixStructure_r = e4.cwrap("GEOSWKTReader_setFixStructure_r", "null", ["number", "number", "number"]), r5.GEOSWKTWriter_create = null, r5.GEOSWKTWriter_create_r = e4.cwrap("GEOSWKTWriter_create_r", "number", ["number"]), r5.GEOSWKTWriter_destroy = null, r5.GEOSWKTWriter_destroy_r = e4.cwrap("GEOSWKTWriter_destroy_r", "null", ["number", "number"]), r5.GEOSWKTWriter_getOutputDimension = null, r5.GEOSWKTWriter_getOutputDimension_r = e4.cwrap("GEOSWKTWriter_getOutputDimension_r", "number", ["number", "number"]), r5.GEOSWKTWriter_setOld3D = null, r5.GEOSWKTWriter_setOld3D_r = e4.cwrap("GEOSWKTWriter_setOld3D_r", "null", ["number", "number", "number"]), r5.GEOSWKTWriter_setOutputDimension = null, r5.GEOSWKTWriter_setOutputDimension_r = e4.cwrap("GEOSWKTWriter_setOutputDimension_r", "null", ["number", "number", "number"]), r5.GEOSWKTWriter_setRoundingPrecision = null, r5.GEOSWKTWriter_setRoundingPrecision_r = e4.cwrap("GEOSWKTWriter_setRoundingPrecision_r", "null", ["number", "number", "number"]), r5.GEOSWKTWriter_setTrim = null, r5.GEOSWKTWriter_setTrim_r = e4.cwrap("GEOSWKTWriter_setTrim_r", "null", ["number", "number", "number"]), r5.GEOSWKTWriter_write = null, r5.GEOSWKTWriter_write_r = e4.cwrap("GEOSWKTWriter_write_r", "number", ["number", "number", "number"]), r5.GEOSCurveToLineParams_create = e4.cwrap("GEOSCurveToLineParams_create", "number", []), r5.GEOSCurveToLineParams_destroy = e4.cwrap("GEOSCurveToLineParams_destroy", "null", ["number"]), r5.GEOSLineToCurveParams_create = e4.cwrap("GEOSLineToCurveParams_create", "number", []), r5.GEOSLineToCurveParams_destroy = e4.cwrap("GEOSLineToCurveParams_destroy", "null", ["number"]);
            })(u4, W), (function(e4, r5) {
              r5.GEOSWASMTotalBounds_r = e4.cwrap("GEOSWASMTotalBounds_r", "number", ["number", "number", "number", "number"]), r5.GEOSWASMTotalBounds = null, r5.GEOSWASMReadPointCoordinates_r = e4.cwrap("GEOSWASMReadPointCoordinates_r", "number", ["number", "number", "number", "number", "number"]), r5.GEOSWASMReadPointCoordinates = null, r5.GEOSWASMCreatePointsFromCoordinates_r = e4.cwrap("GEOSWASMCreatePointsFromCoordinates_r", "number", ["number", "number", "number", "number", "number"]), r5.GEOSWASMCreatePointsFromCoordinates = null, r5.GEOSWASMArea_r = e4.cwrap("GEOSWASMArea_r", "number", ["number", "number", "number", "number"]), r5.GEOSWASMArea = null, r5.GEOSWASMContains_r = e4.cwrap("GEOSWASMContains_r", "number", ["number", "number", "number", "number", "number"]), r5.GEOSWASMContains = null, r5.GEOSWASMPreparedContains_r = e4.cwrap("GEOSWASMPreparedContains_r", "number", ["number", "number", "number", "number", "number"]), r5.GEOSWASMPreparedContains = null, r5.GEOSWASMBufferWithParams_r = e4.cwrap("GEOSWASMBufferWithParams_r", "number", ["number", "number", "number", "number", "number", "number"]), r5.GEOSWASMBufferWithParams = null, r5.GEOSWASMClipByRect_r = e4.cwrap("GEOSWASMClipByRect_r", "number", ["number", "number", "number", "number", "number", "number", "number", "number"]), r5.GEOSWASMClipByRect = null, r5.GEOSWASMSTRtreeInsert_r = e4.cwrap("GEOSWASMSTRtreeInsert_r", "number", ["number", "number", "number", "number", "number", "number"]), r5.GEOSWASMSTRtreeInsert = null, r5.GEOSWASMSTRtreeQuery_r = e4.cwrap("GEOSWASMSTRtreeQuery_r", "number", ["number", "number", "number", "number", "number", "number", "number"]), r5.GEOSWASMSTRtreeQuery = null, r5.GEOSWASMSTRtreeNearest_r = e4.cwrap("GEOSWASMSTRtreeNearest_r", "number", ["number", "number", "number", "number", "number", "number", "number", "number"]), r5.GEOSWASMSTRtreeNearest = null;
            })(u4, W);
            const _3 = W.Module.addFunction(((e4) => {
              const r5 = W.Module.UTF8ToString(e4);
              if (!n3) throw new Error(r5);
              n3(r5);
            }), "vii"), a3 = W.Module.addFunction(((e4) => {
              const r5 = W.Module.UTF8ToString(e4);
              r5 && (t3 ? t3(r5) : console.log(r5));
            }), "vii");
            W.finishGEOS = () => {
              W.GEOS_finish_r(W._ctx), W._ctx = null;
            }, W.initGEOS = () => {
              if (null !== W._ctx) throw new Error("GEOS has already been initialized. Call finishGEOS before re-initializing.");
              W._ctx = W.GEOS_init_r(), W.GEOSContext_setErrorMessageHandler_r(W._ctx, _3), W.GEOSContext_setNoticeMessageHandler_r(W._ctx, a3);
            }, Object.keys(W).forEach(((e4) => {
              if ("function" == typeof W[e4] && e4.endsWith("_r")) {
                const r5 = e4.slice(0, -2);
                W[r5] = (...r6) => W[e4](W._ctx, ...r6);
              }
            })), Object.keys(W.GEOSGeomTypes).forEach(((e4) => {
              W[e4] = W.GEOSGeomTypes[e4];
            })), r4 && W.initGEOS();
          })(n2);
        } catch (e3) {
          console.log("error initializing geos.js", e3);
        }
      }, t2.destroy = function() {
        W.finishGEOS();
      }, e2(t2).then((() => r3(W)), u3);
    }));
    return r2 = S2, S2.catch((() => {
      r2 = void 0;
    })), r2;
  };
})((async function(e2 = {}) {
  var r2 = e2, n2 = !!globalThis.window, t2 = !!globalThis.WorkerGlobalScope, u2 = globalThis.process?.versions?.node && "renderer" != globalThis.process?.type;
  if (u2) {
    const { createRequire: e3 } = await import("module");
    var _2 = e3(import.meta.url);
  }
  var a2, S2, m2 = "./this.program", G2 = import.meta.url, o2 = "";
  if (u2) {
    var E2 = _2("fs");
    G2.startsWith("file:") && (o2 = _2("path").dirname(_2("url").fileURLToPath(G2)) + "/"), S2 = (e3) => (e3 = v(e3) ? new URL(e3) : e3, E2.readFileSync(e3)), a2 = async (e3) => (e3 = v(e3) ? new URL(e3) : e3, E2.readFileSync(e3, void 0)), 1 < P.argv.length && (m2 = P.argv[1].replace(/\\/g, "/"));
  } else if (n2 || t2) {
    try {
      o2 = new URL(".", G2).href;
    } catch {
    }
    t2 && (S2 = (e3) => {
      var r3 = new XMLHttpRequest();
      return r3.open("GET", e3, false), r3.responseType = "arraybuffer", r3.send(null), new Uint8Array(r3.response);
    }), a2 = async (e3) => {
      if (v(e3)) return new Promise(((r4, n3) => {
        var t3 = new XMLHttpRequest();
        t3.open("GET", e3, true), t3.responseType = "arraybuffer", t3.onload = () => {
          200 == t3.status || 0 == t3.status && t3.response ? r4(t3.response) : n3(t3.status);
        }, t3.onerror = n3, t3.send(null);
      }));
      var r3 = await fetch(e3, { credentials: "same-origin" });
      if (r3.ok) return r3.arrayBuffer();
      throw Error(r3.status + " : " + r3.url);
    };
  }
  console.log.bind(console);
  var O3, i2, l2, s2, b2, c2, d2, p2, C11, g2, f2, y2, W2 = console.error.bind(console), w2 = false, v = (e3) => e3.startsWith("file://"), T = false;
  function R() {
    var e3 = ne.buffer;
    r2.HEAP8 = s2 = new Int8Array(e3), c2 = new Int16Array(e3), r2.HEAPU8 = b2 = new Uint8Array(e3), r2.HEAP32 = d2 = new Int32Array(e3), r2.HEAPU32 = p2 = new Uint32Array(e3), r2.HEAPF32 = C11 = new Float32Array(e3), r2.HEAPF64 = g2 = new Float64Array(e3), f2 = new BigInt64Array(e3), new BigUint64Array(e3);
  }
  function D(e3) {
    throw r2.onAbort?.(e3), W2(e3 = "Aborted(" + e3 + ")"), w2 = true, e3 += ". Build with -sASSERTIONS for more info.", T && $(), e3 = new WebAssembly.RuntimeError(e3), l2?.(e3), e3;
  }
  async function B(e3, r3) {
    try {
      var n3 = await (async function(e4) {
        if (!O3) try {
          var r4 = await a2(e4);
          return new Uint8Array(r4);
        } catch {
        }
        if (e4 == y2 && O3) e4 = new Uint8Array(O3);
        else {
          if (!S2) throw "both async and sync fetching of the wasm failed";
          e4 = S2(e4);
        }
        return e4;
      })(e3);
      return await WebAssembly.instantiate(n3, r3);
    } catch (e4) {
      W2(`failed to asynchronously prepare wasm: ${e4}`), D(e4);
    }
  }
  var M2, h, I2 = (e3) => {
    for (; 0 < e3.length; ) e3.shift()(r2);
  }, N = [], K = [], q = () => {
    var e3 = r2.preRun.shift();
    K.push(e3);
  }, L = globalThis.TextDecoder && new TextDecoder(), A5 = (e3 = 0, r3, n3) => {
    var t3 = b2, u3 = e3;
    if (r3 = u3 + r3, n3) n3 = r3;
    else {
      for (; t3[u3] && !(u3 >= r3); ) ++u3;
      n3 = u3;
    }
    if (16 < n3 - e3 && t3.buffer && L) return L.decode(t3.subarray(e3, n3));
    for (u3 = ""; e3 < n3; ) if (128 & (r3 = t3[e3++])) {
      var _3 = 63 & t3[e3++];
      if (192 == (224 & r3)) u3 += String.fromCharCode((31 & r3) << 6 | _3);
      else {
        var a3 = 63 & t3[e3++];
        65536 > (r3 = 224 == (240 & r3) ? (15 & r3) << 12 | _3 << 6 | a3 : (7 & r3) << 18 | _3 << 12 | a3 << 6 | 63 & t3[e3++]) ? u3 += String.fromCharCode(r3) : (r3 -= 65536, u3 += String.fromCharCode(55296 | r3 >> 10, 56320 | 1023 & r3));
      }
    } else u3 += String.fromCharCode(r3);
    return u3;
  }, x = (e3, r3, n3) => {
    var t3 = b2;
    if (!(0 < n3)) return 0;
    var u3 = r3;
    n3 = r3 + n3 - 1;
    for (var _3 = 0; _3 < e3.length; ++_3) {
      var a3 = e3.codePointAt(_3);
      if (127 >= a3) {
        if (r3 >= n3) break;
        t3[r3++] = a3;
      } else if (2047 >= a3) {
        if (r3 + 1 >= n3) break;
        t3[r3++] = 192 | a3 >> 6, t3[r3++] = 128 | 63 & a3;
      } else if (65535 >= a3) {
        if (r3 + 2 >= n3) break;
        t3[r3++] = 224 | a3 >> 12, t3[r3++] = 128 | a3 >> 6 & 63, t3[r3++] = 128 | 63 & a3;
      } else {
        if (r3 + 3 >= n3) break;
        t3[r3++] = 240 | a3 >> 18, t3[r3++] = 128 | a3 >> 12 & 63, t3[r3++] = 128 | a3 >> 6 & 63, t3[r3++] = 128 | 63 & a3, _3++;
      }
    }
    return t3[r3] = 0, r3 - u3;
  }, F = {}, H = () => {
    if (!M2) {
      var e3, r3 = { USER: "web_user", LOGNAME: "web_user", PATH: "/", PWD: "/", HOME: "/home/web_user", LANG: ("object" == typeof navigator && navigator.language || "C").replace("-", "_") + ".UTF-8", _: m2 || "./this.program" };
      for (e3 in F) void 0 === F[e3] ? delete r3[e3] : r3[e3] = F[e3];
      var n3 = [];
      for (e3 in r3) n3.push(`${e3}=${r3[e3]}`);
      M2 = n3;
    }
    return M2;
  }, U = (e3) => {
    for (var r3 = 0, n3 = 0; n3 < e3.length; ++n3) {
      var t3 = e3.charCodeAt(n3);
      127 >= t3 ? r3++ : 2047 >= t3 ? r3 += 2 : 55296 <= t3 && 57343 >= t3 ? (r3 += 4, ++n3) : r3 += 3;
    }
    return r3;
  }, X = (e3) => {
    (X = (() => {
      if (u2) {
        var e4 = _2("crypto");
        return (r3) => e4.randomFillSync(r3);
      }
      return (e5) => crypto.getRandomValues(e5);
    })())(e3);
  }, V2 = [], Y = (e3) => {
    var r3 = V2[e3];
    return r3 || (V2[e3] = r3 = te.get(e3)), r3;
  }, k = [], z = (e3) => {
    const r3 = e3.length;
    return [r3 % 128 | 128, r3 >> 7, ...e3];
  }, J = { i: 127, p: 127, j: 126, f: 125, d: 124, e: 111 }, Z2 = (e3) => z(Array.from(e3, ((e4) => J[e4]))), j = (e3, n3, t3, u3) => {
    var _3 = { string: (e4) => {
      var r3 = 0;
      if (null != e4 && 0 !== e4) {
        r3 = U(e4) + 1;
        var n4 = ee(r3);
        x(e4, n4, r3), r3 = n4;
      }
      return r3;
    }, array: (e4) => {
      var r3 = ee(e4.length);
      return s2.set(e4, r3), r3;
    } };
    e3 = r2["_" + e3];
    var a3, S3 = [], m3 = 0;
    if (u3) for (var G3 = 0; G3 < u3.length; G3++) {
      var o3 = _3[t3[G3]];
      o3 ? (0 === m3 && (m3 = re()), S3[G3] = o3(u3[G3])) : S3[G3] = u3[G3];
    }
    return t3 = e3(...S3), a3 = t3, 0 !== m3 && Q(m3), "string" === n3 ? a3 ? A5(a3) : "" : "boolean" === n3 ? !!a3 : a3;
  };
  if (r2.printErr && (W2 = r2.printErr), r2.wasmBinary && (O3 = r2.wasmBinary), r2.thisProgram && (m2 = r2.thisProgram), r2.preInit) for ("function" == typeof r2.preInit && (r2.preInit = [r2.preInit]); 0 < r2.preInit.length; ) r2.preInit.shift()();
  r2.ccall = j, r2.cwrap = (e3, n3, t3, u3) => {
    var _3 = !t3 || t3.every(((e4) => "number" === e4 || "boolean" === e4));
    return "string" !== n3 && _3 && !u3 ? r2["_" + e3] : (...r3) => j(e3, n3, t3, r3);
  }, r2.addFunction = (e3, r3) => {
    if (!h) {
      h = /* @__PURE__ */ new WeakMap();
      var n3 = te.length;
      if (h) for (var t3 = 0; t3 < 0 + n3; t3++) {
        var u3 = Y(t3);
        u3 && h.set(u3, t3);
      }
    }
    if (n3 = h.get(e3) || 0) return n3;
    n3 = k.length ? k.pop() : te.grow(1);
    try {
      te.set(n3, e3), V2[n3] = te.get(n3);
    } catch (t4) {
      if (!(t4 instanceof TypeError)) throw t4;
      r3 = Uint8Array.of(0, 97, 115, 109, 1, 0, 0, 0, 1, ...z([1, 96, ...Z2(r3.slice(1)), ...Z2("v" === r3[0] ? "" : r3[0])]), 2, 7, 1, 1, 101, 1, 102, 0, 0, 7, 5, 1, 1, 102, 0, 0), r3 = new WebAssembly.Module(r3), r3 = new WebAssembly.Instance(r3, { e: { f: e3 } }).exports.f, te.set(n3, r3), V2[n3] = te.get(n3);
    }
    return h.set(e3, n3), n3;
  }, r2.removeFunction = (e3) => {
    h.delete(Y(e3)), te.set(e3, null), V2[e3] = te.get(e3), k.push(e3);
  }, r2.setValue = function(e3, r3, n3 = "i8") {
    switch (n3.endsWith("*") && (n3 = "*"), n3) {
      case "i1":
      case "i8":
        s2[e3] = r3;
        break;
      case "i16":
        c2[e3 >> 1] = r3;
        break;
      case "i32":
        d2[e3 >> 2] = r3;
        break;
      case "i64":
        f2[e3 >> 3] = BigInt(r3);
        break;
      case "float":
        C11[e3 >> 2] = r3;
        break;
      case "double":
        g2[e3 >> 3] = r3;
        break;
      case "*":
        p2[e3 >> 2] = r3;
        break;
      default:
        D(`invalid type for setValue: ${n3}`);
    }
  }, r2.getValue = function(e3, r3 = "i8") {
    switch (r3.endsWith("*") && (r3 = "*"), r3) {
      case "i1":
      case "i8":
        return s2[e3];
      case "i16":
        return c2[e3 >> 1];
      case "i32":
        return d2[e3 >> 2];
      case "i64":
        return f2[e3 >> 3];
      case "float":
        return C11[e3 >> 2];
      case "double":
        return g2[e3 >> 3];
      case "*":
        return p2[e3 >> 2];
      default:
        D(`invalid type for getValue: ${r3}`);
    }
  }, r2.UTF8ToString = (e3, r3, n3) => e3 ? A5(e3, r3, n3) : "", r2.stringToUTF8 = (e3, r3, n3) => x(e3, r3, n3);
  var $, Q, ee, re, ne, te, ue, _e = { __assert_fail: (e3, r3, n3, t3) => D(`Assertion failed: ${e3 ? A5(e3) : ""}, at: ` + [r3 ? r3 ? A5(r3) : "" : "unknown filename", n3, t3 ? t3 ? A5(t3) : "" : "unknown function"]), _abort_js: () => D(""), _tzset_js: (e3, r3, n3, t3) => {
    var u3 = (/* @__PURE__ */ new Date()).getFullYear(), _3 = new Date(u3, 0, 1).getTimezoneOffset();
    u3 = new Date(u3, 6, 1).getTimezoneOffset(), p2[e3 >> 2] = 60 * Math.max(_3, u3), d2[r3 >> 2] = Number(_3 != u3), e3 = (r3 = (e4) => {
      var r4 = Math.abs(e4);
      return `UTC${0 <= e4 ? "-" : "+"}${String(Math.floor(r4 / 60)).padStart(2, "0")}${String(r4 % 60).padStart(2, "0")}`;
    })(_3), r3 = r3(u3), u3 < _3 ? (x(e3, n3, 17), x(r3, t3, 17)) : (x(e3, t3, 17), x(r3, n3, 17));
  }, emscripten_resize_heap: (e3) => {
    var r3 = b2.length;
    if (2147483648 < (e3 >>>= 0)) return false;
    for (var n3 = 1; 4 >= n3; n3 *= 2) {
      var t3 = r3 * (1 + 0.2 / n3);
      t3 = Math.min(t3, e3 + 100663296);
      e: {
        t3 = (Math.min(2147483648, 65536 * Math.ceil(Math.max(e3, t3) / 65536)) - ne.buffer.byteLength + 65535) / 65536 | 0;
        try {
          ne.grow(t3), R();
          var u3 = 1;
          break e;
        } catch (e4) {
        }
        u3 = void 0;
      }
      if (u3) return true;
    }
    return false;
  }, environ_get: (e3, r3) => {
    var n3, t3 = 0, u3 = 0;
    for (n3 of H()) {
      var _3 = r3 + t3;
      p2[e3 + u3 >> 2] = _3, t3 += x(n3, _3, 1 / 0) + 1, u3 += 4;
    }
    return 0;
  }, environ_sizes_get: (e3, r3) => {
    var n3 = H();
    for (var t3 of (p2[e3 >> 2] = n3.length, e3 = 0, n3)) e3 += U(t3) + 1;
    return p2[r3 >> 2] = e3, 0;
  }, random_get: (e3, r3) => (X(b2.subarray(e3, e3 + r3)), 0) };
  return ue = await (async function() {
    function e3(e4) {
      return e4 = ue = e4.exports, r2._GEOSWASMTotalBounds_r = e4.GEOSWASMTotalBounds_r, r2._GEOSWASMReadPointCoordinates_r = e4.GEOSWASMReadPointCoordinates_r, r2._GEOSWASMCreatePointsFromCoordinates_r = e4.GEOSWASMCreatePointsFromCoordinates_r, r2._GEOSGeom_destroy_r = e4.GEOSGeom_destroy_r, r2._GEOSWASMArea_r = e4.GEOSWASMArea_r, r2._GEOSWASMContains_r = e4.GEOSWASMContains_r, r2._GEOSContains_r = e4.GEOSContains_r, r2._GEOSWASMPreparedContains_r = e4.GEOSWASMPreparedContains_r, r2._GEOSPreparedContains_r = e4.GEOSPreparedContains_r, r2._GEOSWASMBufferWithParams_r = e4.GEOSWASMBufferWithParams_r, r2._GEOSBufferWithParams_r = e4.GEOSBufferWithParams_r, r2._GEOSWASMClipByRect_r = e4.GEOSWASMClipByRect_r, r2._GEOSClipByRect_r = e4.GEOSClipByRect_r, r2._GEOSWASMSTRtreeInsert_r = e4.GEOSWASMSTRtreeInsert_r, r2._GEOSWASMSTRtreeQuery_r = e4.GEOSWASMSTRtreeQuery_r, r2._GEOSisEmpty_r = e4.GEOSisEmpty_r, r2._GEOSSTRtree_query_r = e4.GEOSSTRtree_query_r, r2._malloc = e4.malloc, r2._GEOSWASMSTRtreeNearest_r = e4.GEOSWASMSTRtreeNearest_r, r2._GEOSSTRtree_nearest_generic_r = e4.GEOSSTRtree_nearest_generic_r, r2._GEOSCurveToLineParams_create = e4.GEOSCurveToLineParams_create, r2._GEOSCurveToLineParams_destroy = e4.GEOSCurveToLineParams_destroy, r2._GEOSLineToCurveParams_create = e4.GEOSLineToCurveParams_create, r2._GEOSLineToCurveParams_destroy = e4.GEOSLineToCurveParams_destroy, r2._GEOS_init_r = e4.GEOS_init_r, r2._GEOSContext_setNoticeHandler_r = e4.GEOSContext_setNoticeHandler_r, r2._GEOSContext_setErrorHandler_r = e4.GEOSContext_setErrorHandler_r, r2._GEOSContext_setNoticeMessageHandler_r = e4.GEOSContext_setNoticeMessageHandler_r, r2._GEOSContext_setErrorMessageHandler_r = e4.GEOSContext_setErrorMessageHandler_r, r2._GEOSContext_setInterruptCallback_r = e4.GEOSContext_setInterruptCallback_r, r2._GEOSContext_setProgressCallback_r = e4.GEOSContext_setProgressCallback_r, r2._GEOSContext_setCurveToLineParams_r = e4.GEOSContext_setCurveToLineParams_r, r2._GEOSContext_setLineToCurveParams_r = e4.GEOSContext_setLineToCurveParams_r, r2._finishGEOS_r = e4.finishGEOS_r, r2._GEOS_finish_r = e4.GEOS_finish_r, r2._GEOSFree_r = e4.GEOSFree_r, r2._GEOSDisjoint_r = e4.GEOSDisjoint_r, r2._GEOSTouches_r = e4.GEOSTouches_r, r2._GEOSIntersects_r = e4.GEOSIntersects_r, r2._GEOSCrosses_r = e4.GEOSCrosses_r, r2._GEOSWithin_r = e4.GEOSWithin_r, r2._free = e4.free, r2._GEOSOverlaps_r = e4.GEOSOverlaps_r, r2._GEOSCovers_r = e4.GEOSCovers_r, r2._GEOSCoveredBy_r = e4.GEOSCoveredBy_r, r2._GEOSEquals_r = e4.GEOSEquals_r, r2._GEOSRelatePattern_r = e4.GEOSRelatePattern_r, r2._GEOSRelatePatternMatch_r = e4.GEOSRelatePatternMatch_r, r2._GEOSRelate_r = e4.GEOSRelate_r, r2._GEOSRelateBoundaryNodeRule_r = e4.GEOSRelateBoundaryNodeRule_r, r2._GEOSisValid_r = e4.GEOSisValid_r, r2._GEOSisValidReason_r = e4.GEOSisValidReason_r, r2._GEOSisValidDetail_r = e4.GEOSisValidDetail_r, r2._GEOSEqualsExact_r = e4.GEOSEqualsExact_r, r2._GEOSEqualsIdentical_r = e4.GEOSEqualsIdentical_r, r2._GEOSDistance_r = e4.GEOSDistance_r, r2._GEOSDistanceWithin_r = e4.GEOSDistanceWithin_r, r2._GEOSDistanceIndexed_r = e4.GEOSDistanceIndexed_r, r2._GEOSHausdorffDistance_r = e4.GEOSHausdorffDistance_r, r2._GEOSHausdorffDistanceWithPoints_r = e4.GEOSHausdorffDistanceWithPoints_r, r2._GEOSHausdorffDistanceDensify_r = e4.GEOSHausdorffDistanceDensify_r, r2._GEOSHausdorffDistanceDensifyWithPoints_r = e4.GEOSHausdorffDistanceDensifyWithPoints_r, r2._GEOSFrechetDistance_r = e4.GEOSFrechetDistance_r, r2._GEOSFrechetDistanceDensify_r = e4.GEOSFrechetDistanceDensify_r, r2._GEOSArea_r = e4.GEOSArea_r, r2._GEOSLength_r = e4.GEOSLength_r, r2._GEOSNearestPoints_r = e4.GEOSNearestPoints_r, r2._GEOSClusterDBSCAN_r = e4.GEOSClusterDBSCAN_r, r2._GEOSClusterGeometryIntersects_r = e4.GEOSClusterGeometryIntersects_r, r2._GEOSClusterEnvelopeIntersects_r = e4.GEOSClusterEnvelopeIntersects_r, r2._GEOSClusterEnvelopeDistance_r = e4.GEOSClusterEnvelopeDistance_r, r2._GEOSClusterGeometryDistance_r = e4.GEOSClusterGeometryDistance_r, r2._GEOSClusterInfo_getNumClusters_r = e4.GEOSClusterInfo_getNumClusters_r, r2._GEOSClusterInfo_getClusterSize_r = e4.GEOSClusterInfo_getClusterSize_r, r2._GEOSClusterInfo_getInputsForClusterN_r = e4.GEOSClusterInfo_getInputsForClusterN_r, r2._GEOSClusterInfo_getClustersForInputs_r = e4.GEOSClusterInfo_getClustersForInputs_r, r2._GEOSClusterInfo_destroy_r = e4.GEOSClusterInfo_destroy_r, r2._GEOSGeomFromWKT_r = e4.GEOSGeomFromWKT_r, r2._GEOSGeomToWKT_r = e4.GEOSGeomToWKT_r, r2._GEOSGeomToWKB_buf_r = e4.GEOSGeomToWKB_buf_r, r2._GEOSGeomFromWKB_buf_r = e4.GEOSGeomFromWKB_buf_r, r2._GEOSGeomToHEX_buf_r = e4.GEOSGeomToHEX_buf_r, r2._GEOSGeomFromHEX_buf_r = e4.GEOSGeomFromHEX_buf_r, r2._GEOSisSimple_r = e4.GEOSisSimple_r, r2._GEOSisSimpleDetail_r = e4.GEOSisSimpleDetail_r, r2._GEOSisRing_r = e4.GEOSisRing_r, r2._GEOSGeomType_r = e4.GEOSGeomType_r, r2._GEOSGeomTypeId_r = e4.GEOSGeomTypeId_r, r2._GEOSEnvelope_r = e4.GEOSEnvelope_r, r2._GEOSIntersection_r = e4.GEOSIntersection_r, r2._GEOSIntersectionPrec_r = e4.GEOSIntersectionPrec_r, r2._GEOSBuffer_r = e4.GEOSBuffer_r, r2._GEOSBufferWithStyle_r = e4.GEOSBufferWithStyle_r, r2._GEOSDensify_r = e4.GEOSDensify_r, r2._GEOSOffsetCurve_r = e4.GEOSOffsetCurve_r, r2._GEOSSingleSidedBuffer_r = e4.GEOSSingleSidedBuffer_r, r2._GEOSConvexHull_r = e4.GEOSConvexHull_r, r2._GEOSConcaveHull_r = e4.GEOSConcaveHull_r, r2._GEOSConcaveHullByLength_r = e4.GEOSConcaveHullByLength_r, r2._GEOSPolygonHullSimplify_r = e4.GEOSPolygonHullSimplify_r, r2._GEOSPolygonHullSimplifyMode_r = e4.GEOSPolygonHullSimplifyMode_r, r2._GEOSConcaveHullOfPolygons_r = e4.GEOSConcaveHullOfPolygons_r, r2._GEOSMinimumRotatedRectangle_r = e4.GEOSMinimumRotatedRectangle_r, r2._GEOSMaximumInscribedCircle_r = e4.GEOSMaximumInscribedCircle_r, r2._GEOSLargestEmptyCircle_r = e4.GEOSLargestEmptyCircle_r, r2._GEOSMinimumWidth_r = e4.GEOSMinimumWidth_r, r2._GEOSMinimumClearanceLine_r = e4.GEOSMinimumClearanceLine_r, r2._GEOSMinimumClearance_r = e4.GEOSMinimumClearance_r, r2._GEOSDifference_r = e4.GEOSDifference_r, r2._GEOSDifferencePrec_r = e4.GEOSDifferencePrec_r, r2._GEOSBoundary_r = e4.GEOSBoundary_r, r2._GEOSSymDifference_r = e4.GEOSSymDifference_r, r2._GEOSSymDifferencePrec_r = e4.GEOSSymDifferencePrec_r, r2._GEOSUnion_r = e4.GEOSUnion_r, r2._GEOSUnionPrec_r = e4.GEOSUnionPrec_r, r2._GEOSCoverageUnion_r = e4.GEOSCoverageUnion_r, r2._GEOSDisjointSubsetUnion_r = e4.GEOSDisjointSubsetUnion_r, r2._GEOSUnaryUnion_r = e4.GEOSUnaryUnion_r, r2._GEOSUnaryUnionPrec_r = e4.GEOSUnaryUnionPrec_r, r2._GEOSNode_r = e4.GEOSNode_r, r2._GEOSSplit_r = e4.GEOSSplit_r, r2._GEOSUnionCascaded_r = e4.GEOSUnionCascaded_r, r2._GEOSPointOnSurface_r = e4.GEOSPointOnSurface_r, r2._GEOSSubdivideByGrid_r = e4.GEOSSubdivideByGrid_r, r2._GEOSGridIntersectionFractions_r = e4.GEOSGridIntersectionFractions_r, r2._GEOSGeom_transformXY_r = e4.GEOSGeom_transformXY_r, r2._GEOSGeom_transformXYZ_r = e4.GEOSGeom_transformXYZ_r, r2._GEOSGeom_setUserData_r = e4.GEOSGeom_setUserData_r, r2._GEOSSetSRID_r = e4.GEOSSetSRID_r, r2._GEOSGetNumCoordinates_r = e4.GEOSGetNumCoordinates_r, r2._GEOSNormalize_r = e4.GEOSNormalize_r, r2._GEOSOrientPolygons_r = e4.GEOSOrientPolygons_r, r2._GEOSGetNumInteriorRings_r = e4.GEOSGetNumInteriorRings_r, r2._GEOSGetNumGeometries_r = e4.GEOSGetNumGeometries_r, r2._GEOSGetGeometryN_r = e4.GEOSGetGeometryN_r, r2._GEOSGetNumCurves_r = e4.GEOSGetNumCurves_r, r2._GEOSGetCurveN_r = e4.GEOSGetCurveN_r, r2._GEOSGeomGetPointN_r = e4.GEOSGeomGetPointN_r, r2._GEOSGeomGetStartPoint_r = e4.GEOSGeomGetStartPoint_r, r2._GEOSGeomGetEndPoint_r = e4.GEOSGeomGetEndPoint_r, r2._GEOSisClosed_r = e4.GEOSisClosed_r, r2._GEOSGeomGetLength_r = e4.GEOSGeomGetLength_r, r2._GEOSGeomGetNumPoints_r = e4.GEOSGeomGetNumPoints_r, r2._GEOSGeomGetX_r = e4.GEOSGeomGetX_r, r2._GEOSGeomGetY_r = e4.GEOSGeomGetY_r, r2._GEOSGeomGetZ_r = e4.GEOSGeomGetZ_r, r2._GEOSGeomGetM_r = e4.GEOSGeomGetM_r, r2._GEOSGetExteriorRing_r = e4.GEOSGetExteriorRing_r, r2._GEOSGetInteriorRingN_r = e4.GEOSGetInteriorRingN_r, r2._GEOSGetCentroid_r = e4.GEOSGetCentroid_r, r2._GEOSHilbertCode_r = e4.GEOSHilbertCode_r, r2._GEOSMinimumBoundingCircle_r = e4.GEOSMinimumBoundingCircle_r, r2._GEOSGeom_createEmptyCollection_r = e4.GEOSGeom_createEmptyCollection_r, r2._GEOSGeom_createCollection_r = e4.GEOSGeom_createCollection_r, r2._GEOSGeom_releaseCollection_r = e4.GEOSGeom_releaseCollection_r, r2._GEOSPolygonize_r = e4.GEOSPolygonize_r, r2._GEOSPolygonize_valid_r = e4.GEOSPolygonize_valid_r, r2._GEOSBuildArea_r = e4.GEOSBuildArea_r, r2._GEOSMakeValid_r = e4.GEOSMakeValid_r, r2._GEOSMakeValidWithParams_r = e4.GEOSMakeValidWithParams_r, r2._GEOSMakeValidParams_create_r = e4.GEOSMakeValidParams_create_r, r2._GEOSMakeValidParams_destroy_r = e4.GEOSMakeValidParams_destroy_r, r2._GEOSMakeValidParams_setKeepCollapsed_r = e4.GEOSMakeValidParams_setKeepCollapsed_r, r2._GEOSMakeValidParams_setMethod_r = e4.GEOSMakeValidParams_setMethod_r, r2._GEOSRemoveRepeatedPoints_r = e4.GEOSRemoveRepeatedPoints_r, r2._GEOSPolygonizer_getCutEdges_r = e4.GEOSPolygonizer_getCutEdges_r, r2._GEOSPolygonize_full_r = e4.GEOSPolygonize_full_r, r2._GEOSLineMerge_r = e4.GEOSLineMerge_r, r2._GEOSMinimumSpanningTree_r = e4.GEOSMinimumSpanningTree_r, r2._GEOSLineMergeDirected_r = e4.GEOSLineMergeDirected_r, r2._GEOSLineSubstring_r = e4.GEOSLineSubstring_r, r2._GEOSReverse_r = e4.GEOSReverse_r, r2._GEOSGeom_getUserData_r = e4.GEOSGeom_getUserData_r, r2._GEOSGetSRID_r = e4.GEOSGetSRID_r, r2._GEOSversion = e4.GEOSversion, r2._GEOSHasZ_r = e4.GEOSHasZ_r, r2._GEOSHasM_r = e4.GEOSHasM_r, r2._GEOS_getWKBOutputDims_r = e4.GEOS_getWKBOutputDims_r, r2._GEOS_setWKBOutputDims_r = e4.GEOS_setWKBOutputDims_r, r2._GEOS_getWKBByteOrder_r = e4.GEOS_getWKBByteOrder_r, r2._GEOS_setWKBByteOrder_r = e4.GEOS_setWKBByteOrder_r, r2._GEOSCoordSeq_create_r = e4.GEOSCoordSeq_create_r, r2._GEOSCoordSeq_createWithDimensions_r = e4.GEOSCoordSeq_createWithDimensions_r, r2._GEOSCoordSeq_copyFromBuffer_r = e4.GEOSCoordSeq_copyFromBuffer_r, r2._GEOSCoordSeq_copyFromArrays_r = e4.GEOSCoordSeq_copyFromArrays_r, r2._GEOSCoordSeq_copyToArrays_r = e4.GEOSCoordSeq_copyToArrays_r, r2._GEOSCoordSeq_copyToBuffer_r = e4.GEOSCoordSeq_copyToBuffer_r, r2._GEOSCoordSeq_hasZ_r = e4.GEOSCoordSeq_hasZ_r, r2._GEOSCoordSeq_hasM_r = e4.GEOSCoordSeq_hasM_r, r2._GEOSCoordSeq_setOrdinate_r = e4.GEOSCoordSeq_setOrdinate_r, r2._GEOSCoordSeq_setX_r = e4.GEOSCoordSeq_setX_r, r2._GEOSCoordSeq_setY_r = e4.GEOSCoordSeq_setY_r, r2._GEOSCoordSeq_setZ_r = e4.GEOSCoordSeq_setZ_r, r2._GEOSCoordSeq_setM_r = e4.GEOSCoordSeq_setM_r, r2._GEOSCoordSeq_setXY_r = e4.GEOSCoordSeq_setXY_r, r2._GEOSCoordSeq_setXYZ_r = e4.GEOSCoordSeq_setXYZ_r, r2._GEOSCoordSeq_clone_r = e4.GEOSCoordSeq_clone_r, r2._GEOSCoordSeq_getOrdinate_r = e4.GEOSCoordSeq_getOrdinate_r, r2._GEOSCoordSeq_getX_r = e4.GEOSCoordSeq_getX_r, r2._GEOSCoordSeq_getY_r = e4.GEOSCoordSeq_getY_r, r2._GEOSCoordSeq_getZ_r = e4.GEOSCoordSeq_getZ_r, r2._GEOSCoordSeq_getM_r = e4.GEOSCoordSeq_getM_r, r2._GEOSCoordSeq_getXY_r = e4.GEOSCoordSeq_getXY_r, r2._GEOSCoordSeq_getXYZ_r = e4.GEOSCoordSeq_getXYZ_r, r2._GEOSCoordSeq_getSize_r = e4.GEOSCoordSeq_getSize_r, r2._GEOSCoordSeq_getDimensions_r = e4.GEOSCoordSeq_getDimensions_r, r2._GEOSCoordSeq_isCCW_r = e4.GEOSCoordSeq_isCCW_r, r2._GEOSCoordSeq_destroy_r = e4.GEOSCoordSeq_destroy_r, r2._GEOSGeom_getCoordSeq_r = e4.GEOSGeom_getCoordSeq_r, r2._GEOSGeom_createEmptyPoint_r = e4.GEOSGeom_createEmptyPoint_r, r2._GEOSGeom_createPoint_r = e4.GEOSGeom_createPoint_r, r2._GEOSGeom_createPointFromXY_r = e4.GEOSGeom_createPointFromXY_r, r2._GEOSGeom_createLinearRing_r = e4.GEOSGeom_createLinearRing_r, r2._GEOSGeom_createEmptyLineString_r = e4.GEOSGeom_createEmptyLineString_r, r2._GEOSGeom_createLineString_r = e4.GEOSGeom_createLineString_r, r2._GEOSGeom_createEmptyPolygon_r = e4.GEOSGeom_createEmptyPolygon_r, r2._GEOSGeom_createPolygon_r = e4.GEOSGeom_createPolygon_r, r2._GEOSGeom_createRectangle_r = e4.GEOSGeom_createRectangle_r, r2._GEOSGeom_createCircularString_r = e4.GEOSGeom_createCircularString_r, r2._GEOSGeom_createEmptyCircularString_r = e4.GEOSGeom_createEmptyCircularString_r, r2._GEOSGeom_createCompoundCurve_r = e4.GEOSGeom_createCompoundCurve_r, r2._GEOSGeom_createEmptyCompoundCurve_r = e4.GEOSGeom_createEmptyCompoundCurve_r, r2._GEOSGeom_createCurvePolygon_r = e4.GEOSGeom_createCurvePolygon_r, r2._GEOSGeom_createEmptyCurvePolygon_r = e4.GEOSGeom_createEmptyCurvePolygon_r, r2._GEOSGeom_clone_r = e4.GEOSGeom_clone_r, r2._GEOSGeom_setPrecision_r = e4.GEOSGeom_setPrecision_r, r2._GEOSGeom_getPrecision_r = e4.GEOSGeom_getPrecision_r, r2._GEOSCurveToLine_r = e4.GEOSCurveToLine_r, r2._GEOSCurveToLineParams_setMaxStepDegrees_r = e4.GEOSCurveToLineParams_setMaxStepDegrees_r, r2._GEOSCurveToLineParams_setMaxDeviation_r = e4.GEOSCurveToLineParams_setMaxDeviation_r, r2._GEOSLineToCurve_r = e4.GEOSLineToCurve_r, r2._GEOSLineToCurveParams_setMaxAngleDifferenceDegrees_r = e4.GEOSLineToCurveParams_setMaxAngleDifferenceDegrees_r, r2._GEOSLineToCurveParams_setMaxStepDegrees_r = e4.GEOSLineToCurveParams_setMaxStepDegrees_r, r2._GEOSLineToCurveParams_setRadiusTolerance_r = e4.GEOSLineToCurveParams_setRadiusTolerance_r, r2._GEOSGeom_getDimensions_r = e4.GEOSGeom_getDimensions_r, r2._GEOSGeom_getCoordinateDimension_r = e4.GEOSGeom_getCoordinateDimension_r, r2._GEOSGeom_getXMin_r = e4.GEOSGeom_getXMin_r, r2._GEOSGeom_getXMax_r = e4.GEOSGeom_getXMax_r, r2._GEOSGeom_getYMin_r = e4.GEOSGeom_getYMin_r, r2._GEOSGeom_getYMax_r = e4.GEOSGeom_getYMax_r, r2._GEOSGeom_getExtent_r = e4.GEOSGeom_getExtent_r, r2._GEOSSimplify_r = e4.GEOSSimplify_r, r2._GEOSTopologyPreserveSimplify_r = e4.GEOSTopologyPreserveSimplify_r, r2._GEOSWKTReader_create_r = e4.GEOSWKTReader_create_r, r2._GEOSWKTReader_destroy_r = e4.GEOSWKTReader_destroy_r, r2._GEOSWKTReader_setFixStructure_r = e4.GEOSWKTReader_setFixStructure_r, r2._GEOSWKTReader_read_r = e4.GEOSWKTReader_read_r, r2._GEOSWKTWriter_create_r = e4.GEOSWKTWriter_create_r, r2._GEOSWKTWriter_destroy_r = e4.GEOSWKTWriter_destroy_r, r2._GEOSWKTWriter_write_r = e4.GEOSWKTWriter_write_r, r2._GEOSWKTWriter_setTrim_r = e4.GEOSWKTWriter_setTrim_r, r2._GEOSWKTWriter_setRoundingPrecision_r = e4.GEOSWKTWriter_setRoundingPrecision_r, r2._GEOSWKTWriter_setOutputDimension_r = e4.GEOSWKTWriter_setOutputDimension_r, r2._GEOSWKTWriter_getOutputDimension_r = e4.GEOSWKTWriter_getOutputDimension_r, r2._GEOSWKTWriter_setOld3D_r = e4.GEOSWKTWriter_setOld3D_r, r2._GEOSWKBReader_create_r = e4.GEOSWKBReader_create_r, r2._GEOSWKBReader_destroy_r = e4.GEOSWKBReader_destroy_r, r2._GEOSWKBReader_setFixStructure_r = e4.GEOSWKBReader_setFixStructure_r, r2._GEOSWKBReader_read_r = e4.GEOSWKBReader_read_r, r2._GEOSWKBReader_readHEX_r = e4.GEOSWKBReader_readHEX_r, r2._GEOSWKBWriter_create_r = e4.GEOSWKBWriter_create_r, r2._GEOSWKBWriter_destroy_r = e4.GEOSWKBWriter_destroy_r, r2._GEOSWKBWriter_write_r = e4.GEOSWKBWriter_write_r, r2._GEOSWKBWriter_writeHEX_r = e4.GEOSWKBWriter_writeHEX_r, r2._GEOSWKBWriter_getOutputDimension_r = e4.GEOSWKBWriter_getOutputDimension_r, r2._GEOSWKBWriter_setOutputDimension_r = e4.GEOSWKBWriter_setOutputDimension_r, r2._GEOSWKBWriter_getByteOrder_r = e4.GEOSWKBWriter_getByteOrder_r, r2._GEOSWKBWriter_setByteOrder_r = e4.GEOSWKBWriter_setByteOrder_r, r2._GEOSWKBWriter_getIncludeSRID_r = e4.GEOSWKBWriter_getIncludeSRID_r, r2._GEOSWKBWriter_setIncludeSRID_r = e4.GEOSWKBWriter_setIncludeSRID_r, r2._GEOSWKBWriter_getFlavor_r = e4.GEOSWKBWriter_getFlavor_r, r2._GEOSWKBWriter_setFlavor_r = e4.GEOSWKBWriter_setFlavor_r, r2._GEOSGeoJSONReader_create_r = e4.GEOSGeoJSONReader_create_r, r2._GEOSGeoJSONReader_destroy_r = e4.GEOSGeoJSONReader_destroy_r, r2._GEOSGeoJSONReader_readGeometry_r = e4.GEOSGeoJSONReader_readGeometry_r, r2._GEOSGeoJSONWriter_create_r = e4.GEOSGeoJSONWriter_create_r, r2._GEOSGeoJSONWriter_destroy_r = e4.GEOSGeoJSONWriter_destroy_r, r2._GEOSGeoJSONWriter_writeGeometry_r = e4.GEOSGeoJSONWriter_writeGeometry_r, r2._GEOSGeoJSONWriter_setOutputDimension_r = e4.GEOSGeoJSONWriter_setOutputDimension_r, r2._GEOSGeoJSONWriter_getOutputDimension_r = e4.GEOSGeoJSONWriter_getOutputDimension_r, r2._GEOSPrepare_r = e4.GEOSPrepare_r, r2._GEOSPreparedGeom_destroy_r = e4.GEOSPreparedGeom_destroy_r, r2._GEOSPreparedContainsXY_r = e4.GEOSPreparedContainsXY_r, r2._GEOSPreparedContainsProperly_r = e4.GEOSPreparedContainsProperly_r, r2._GEOSPreparedCoveredBy_r = e4.GEOSPreparedCoveredBy_r, r2._GEOSPreparedCovers_r = e4.GEOSPreparedCovers_r, r2._GEOSPreparedCrosses_r = e4.GEOSPreparedCrosses_r, r2._GEOSPreparedDisjoint_r = e4.GEOSPreparedDisjoint_r, r2._GEOSPreparedIntersects_r = e4.GEOSPreparedIntersects_r, r2._GEOSPreparedIntersectsXY_r = e4.GEOSPreparedIntersectsXY_r, r2._GEOSPreparedOverlaps_r = e4.GEOSPreparedOverlaps_r, r2._GEOSPreparedTouches_r = e4.GEOSPreparedTouches_r, r2._GEOSPreparedWithin_r = e4.GEOSPreparedWithin_r, r2._GEOSPreparedRelate_r = e4.GEOSPreparedRelate_r, r2._GEOSPreparedRelatePattern_r = e4.GEOSPreparedRelatePattern_r, r2._GEOSPreparedNearestPoints_r = e4.GEOSPreparedNearestPoints_r, r2._GEOSPreparedDistance_r = e4.GEOSPreparedDistance_r, r2._GEOSPreparedDistanceWithin_r = e4.GEOSPreparedDistanceWithin_r, r2._GEOSSTRtree_create_r = e4.GEOSSTRtree_create_r, r2._GEOSSTRtree_build_r = e4.GEOSSTRtree_build_r, r2._GEOSSTRtree_insert_r = e4.GEOSSTRtree_insert_r, r2._GEOSSTRtree_nearest_r = e4.GEOSSTRtree_nearest_r, r2._GEOSSTRtree_iterate_r = e4.GEOSSTRtree_iterate_r, r2._GEOSSTRtree_remove_r = e4.GEOSSTRtree_remove_r, r2._GEOSSTRtree_destroy_r = e4.GEOSSTRtree_destroy_r, r2._GEOSProject_r = e4.GEOSProject_r, r2._GEOSInterpolate_r = e4.GEOSInterpolate_r, r2._GEOSProjectNormalized_r = e4.GEOSProjectNormalized_r, r2._GEOSInterpolateNormalized_r = e4.GEOSInterpolateNormalized_r, r2._GEOSGeom_extractUniquePoints_r = e4.GEOSGeom_extractUniquePoints_r, r2._GEOSOrientationIndex_r = e4.GEOSOrientationIndex_r, r2._GEOSSharedPaths_r = e4.GEOSSharedPaths_r, r2._GEOSSnap_r = e4.GEOSSnap_r, r2._GEOSBufferParams_create_r = e4.GEOSBufferParams_create_r, r2._GEOSBufferParams_destroy_r = e4.GEOSBufferParams_destroy_r, r2._GEOSBufferParams_setEndCapStyle_r = e4.GEOSBufferParams_setEndCapStyle_r, r2._GEOSBufferParams_setJoinStyle_r = e4.GEOSBufferParams_setJoinStyle_r, r2._GEOSBufferParams_setMitreLimit_r = e4.GEOSBufferParams_setMitreLimit_r, r2._GEOSBufferParams_setQuadrantSegments_r = e4.GEOSBufferParams_setQuadrantSegments_r, r2._GEOSBufferParams_setSingleSided_r = e4.GEOSBufferParams_setSingleSided_r, r2._GEOSDelaunayTriangulation_r = e4.GEOSDelaunayTriangulation_r, r2._GEOSConstrainedDelaunayTriangulation_r = e4.GEOSConstrainedDelaunayTriangulation_r, r2._GEOSVoronoiDiagram_r = e4.GEOSVoronoiDiagram_r, r2._GEOSSegmentIntersection_r = e4.GEOSSegmentIntersection_r, r2._GEOSCoverageIsValid_r = e4.GEOSCoverageIsValid_r, r2._GEOSCoverageSimplifyVW_r = e4.GEOSCoverageSimplifyVW_r, r2._GEOSCoverageCleanParams_create_r = e4.GEOSCoverageCleanParams_create_r, r2._GEOSCoverageCleanParams_destroy_r = e4.GEOSCoverageCleanParams_destroy_r, r2._GEOSCoverageCleanParams_setSnappingDistance_r = e4.GEOSCoverageCleanParams_setSnappingDistance_r, r2._GEOSCoverageCleanParams_setGapMaximumWidth_r = e4.GEOSCoverageCleanParams_setGapMaximumWidth_r, r2._GEOSCoverageCleanParams_setOverlapMergeStrategy_r = e4.GEOSCoverageCleanParams_setOverlapMergeStrategy_r, r2._GEOSCoverageCleanWithParams_r = e4.GEOSCoverageCleanWithParams_r, r2._GEOSCoverageClean_r = e4.GEOSCoverageClean_r, r2._GEOSCoverageEdges_r = e4.GEOSCoverageEdges_r, $ = e4.__trap, Q = e4._emscripten_stack_restore, ee = e4._emscripten_stack_alloc, re = e4.emscripten_stack_get_current, ne = e4.memory, te = e4.__indirect_function_table, R(), ue;
    }
    var n3 = { env: _e, wasi_snapshot_preview1: _e };
    return r2.instantiateWasm ? new Promise(((t3) => {
      r2.instantiateWasm(n3, ((r3, n4) => {
        t3(e3(r3));
      }));
    })) : (y2 ??= r2.locateFile ? r2.locateFile ? r2.locateFile("geos.wasm", o2) : o2 + "geos.wasm" : new URL("geos.wasm", import.meta.url).href, e3((await (async function(e4) {
      var r3 = y2;
      if (!O3 && !v(r3) && !u2) try {
        var n4 = fetch(r3, { credentials: "same-origin" });
        return await WebAssembly.instantiateStreaming(n4, e4);
      } catch (e5) {
        W2(`wasm streaming compile failed: ${e5}`), W2("falling back to ArrayBuffer instantiation");
      }
      return B(r3, e4);
    })(n3)).instance));
  })(), (function() {
    function e3() {
      if (r2.calledRun = true, !w2) {
        if (T = true, ue.__wasm_call_ctors(), i2?.(r2), r2.onRuntimeInitialized?.(), r2.postRun) for ("function" == typeof r2.postRun && (r2.postRun = [r2.postRun]); r2.postRun.length; ) {
          var e4 = r2.postRun.shift();
          N.push(e4);
        }
        I2(N);
      }
    }
    if (r2.preRun) for ("function" == typeof r2.preRun && (r2.preRun = [r2.preRun]); r2.preRun.length; ) q();
    I2(K), r2.setStatus ? (r2.setStatus("Running..."), setTimeout((() => {
      setTimeout((() => r2.setStatus("")), 1), e3();
    }), 1)) : e3();
  })(), T ? r2 : new Promise(((e3, r3) => {
    i2 = e3, l2 = r3;
  }));
}));

// node_modules/proj4/lib/global.js
function global_default(defs2) {
  defs2("EPSG:4326", "+title=WGS 84 (long/lat) +proj=longlat +ellps=WGS84 +datum=WGS84 +units=degrees");
  defs2("EPSG:4269", "+title=NAD83 (long/lat) +proj=longlat +a=6378137.0 +b=6356752.31414036 +ellps=GRS80 +datum=NAD83 +units=degrees");
  defs2("EPSG:3857", "+title=WGS 84 / Pseudo-Mercator +proj=merc +a=6378137 +b=6378137 +lat_ts=0.0 +lon_0=0.0 +x_0=0.0 +y_0=0 +k=1.0 +units=m +nadgrids=@null +no_defs");
  for (var i2 = 1; i2 <= 60; ++i2) {
    defs2("EPSG:" + (32600 + i2), "+proj=utm +zone=" + i2 + " +datum=WGS84 +units=m");
    defs2("EPSG:" + (32700 + i2), "+proj=utm +zone=" + i2 + " +south +datum=WGS84 +units=m");
  }
  defs2("EPSG:5041", "+title=WGS 84 / UPS North (E,N) +proj=stere +lat_0=90 +lon_0=0 +k=0.994 +x_0=2000000 +y_0=2000000 +datum=WGS84 +units=m");
  defs2("EPSG:5042", "+title=WGS 84 / UPS South (E,N) +proj=stere +lat_0=-90 +lon_0=0 +k=0.994 +x_0=2000000 +y_0=2000000 +datum=WGS84 +units=m");
  defs2.WGS84 = defs2["EPSG:4326"];
  defs2["EPSG:3785"] = defs2["EPSG:3857"];
  defs2.GOOGLE = defs2["EPSG:3857"];
  defs2["EPSG:900913"] = defs2["EPSG:3857"];
  defs2["EPSG:102113"] = defs2["EPSG:3857"];
}

// node_modules/proj4/lib/constants/values.js
var PJD_3PARAM = 1;
var PJD_7PARAM = 2;
var PJD_GRIDSHIFT = 3;
var PJD_WGS84 = 4;
var PJD_NODATUM = 5;
var SRS_WGS84_SEMIMAJOR = 6378137;
var SRS_WGS84_SEMIMINOR = 6356752314e-3;
var SRS_WGS84_ESQUARED = 0.0066943799901413165;
var SEC_TO_RAD = 484813681109536e-20;
var HALF_PI = Math.PI / 2;
var SIXTH = 0.16666666666666666;
var RA4 = 0.04722222222222222;
var RA6 = 0.022156084656084655;
var EPSLN = 1e-10;
var D2R = 0.017453292519943295;
var R2D = 57.29577951308232;
var FORTPI = Math.PI / 4;
var TWO_PI = Math.PI * 2;
var SPI = 3.14159265359;

// node_modules/proj4/lib/constants/PrimeMeridian.js
var primeMeridian = {};
primeMeridian.greenwich = 0;
primeMeridian.lisbon = -9.131906111111;
primeMeridian.paris = 2.337229166667;
primeMeridian.bogota = -74.080916666667;
primeMeridian.madrid = -3.687938888889;
primeMeridian.rome = 12.452333333333;
primeMeridian.bern = 7.439583333333;
primeMeridian.jakarta = 106.807719444444;
primeMeridian.ferro = -17.666666666667;
primeMeridian.brussels = 4.367975;
primeMeridian.stockholm = 18.058277777778;
primeMeridian.athens = 23.7163375;
primeMeridian.oslo = 10.722916666667;
var PrimeMeridian_default = primeMeridian;

// node_modules/proj4/lib/constants/units.js
var units_default = {
  mm: { to_meter: 1e-3 },
  cm: { to_meter: 0.01 },
  ft: { to_meter: 0.3048 },
  "us-ft": { to_meter: 1200 / 3937 },
  fath: { to_meter: 1.8288 },
  kmi: { to_meter: 1852 },
  "us-ch": { to_meter: 20.1168402336805 },
  "us-mi": { to_meter: 1609.34721869444 },
  km: { to_meter: 1e3 },
  "ind-ft": { to_meter: 0.30479841 },
  "ind-yd": { to_meter: 0.91439523 },
  mi: { to_meter: 1609.344 },
  yd: { to_meter: 0.9144 },
  ch: { to_meter: 20.1168 },
  link: { to_meter: 0.201168 },
  dm: { to_meter: 0.1 },
  in: { to_meter: 0.0254 },
  "ind-ch": { to_meter: 20.11669506 },
  "us-in": { to_meter: 0.025400050800101 },
  "us-yd": { to_meter: 0.914401828803658 }
};

// node_modules/proj4/lib/match.js
var ignoredChar = /[\s_\-\/\(\)]/g;
function match(obj, key) {
  if (obj[key]) {
    return obj[key];
  }
  var keys = Object.keys(obj);
  var lkey = key.toLowerCase().replace(ignoredChar, "");
  var i2 = -1;
  var testkey, processedKey;
  while (++i2 < keys.length) {
    testkey = keys[i2];
    processedKey = testkey.toLowerCase().replace(ignoredChar, "");
    if (processedKey === lkey) {
      return obj[testkey];
    }
  }
}

// node_modules/proj4/lib/projString.js
function projString_default(defData) {
  var self2 = {};
  var paramObj = defData.split("+").map(function(v) {
    return v.trim();
  }).filter(function(a2) {
    return a2;
  }).reduce(function(p2, a2) {
    var split = a2.split("=");
    split.push(true);
    p2[split[0].toLowerCase()] = split[1];
    return p2;
  }, {});
  var paramName, paramVal, paramOutname;
  var params2 = {
    proj: function(v) {
      self2.projName = ["lonlat", "latlon", "latlong"].includes(v) ? "longlat" : v;
    },
    datum: "datumCode",
    rf: function(v) {
      self2.rf = parseFloat(v);
    },
    lat_0: function(v) {
      self2.lat0 = v * D2R;
    },
    lat_1: function(v) {
      self2.lat1 = v * D2R;
    },
    lat_2: function(v) {
      self2.lat2 = v * D2R;
    },
    lat_ts: function(v) {
      self2.lat_ts = v * D2R;
    },
    lon_0: function(v) {
      self2.long0 = v * D2R;
    },
    lon_wrap: function(v) {
      self2.long_wrap = parseFloat(v) * D2R;
    },
    lon_1: function(v) {
      self2.long1 = v * D2R;
    },
    lon_2: function(v) {
      self2.long2 = v * D2R;
    },
    alpha: function(v) {
      self2.alpha = parseFloat(v) * D2R;
    },
    gamma: function(v) {
      self2.rectified_grid_angle = parseFloat(v) * D2R;
    },
    lonc: function(v) {
      self2.longc = v * D2R;
    },
    x_0: function(v) {
      self2.x0 = parseFloat(v);
    },
    y_0: function(v) {
      self2.y0 = parseFloat(v);
    },
    h_0: function(v) {
      self2.h = parseFloat(v);
    },
    k_0: function(v) {
      self2.k0 = parseFloat(v);
    },
    k: function(v) {
      self2.k0 = parseFloat(v);
    },
    a: function(v) {
      self2.a = parseFloat(v);
    },
    b: function(v) {
      self2.b = parseFloat(v);
    },
    r: function(v) {
      self2.a = self2.b = parseFloat(v);
    },
    r_a: function() {
      self2.R_A = true;
    },
    zone: function(v) {
      self2.zone = parseInt(v, 10);
    },
    south: function() {
      self2.utmSouth = true;
    },
    hyperbolic: function() {
      self2.hyperbolic = true;
    },
    towgs84: function(v) {
      self2.datum_params = v.split(",").map(function(a2) {
        return parseFloat(a2);
      });
    },
    to_meter: function(v) {
      self2.to_meter = parseFloat(v);
    },
    units: function(v) {
      self2.units = v;
      var unit = match(units_default, v);
      if (unit) {
        self2.to_meter = unit.to_meter;
      }
    },
    from_greenwich: function(v) {
      self2.from_greenwich = v * D2R;
    },
    pm: function(v) {
      var pm = match(PrimeMeridian_default, v);
      self2.from_greenwich = (pm ? pm : parseFloat(v)) * D2R;
    },
    nadgrids: function(v) {
      if (v === "@null") {
        self2.datumCode = "none";
      } else {
        self2.nadgrids = v;
      }
    },
    axis: function(v) {
      var legalAxis = "ewnsud";
      if (v.length === 3 && legalAxis.indexOf(v.substr(0, 1)) !== -1 && legalAxis.indexOf(v.substr(1, 1)) !== -1 && legalAxis.indexOf(v.substr(2, 1)) !== -1) {
        self2.axis = v;
      }
    },
    approx: function() {
      self2.approx = true;
    },
    over: function() {
      self2.over = true;
    }
  };
  for (paramName in paramObj) {
    paramVal = paramObj[paramName];
    if (paramName in params2) {
      paramOutname = params2[paramName];
      if (typeof paramOutname === "function") {
        paramOutname(paramVal);
      } else {
        self2[paramOutname] = paramVal;
      }
    } else {
      self2[paramName] = paramVal;
    }
  }
  if (typeof self2.datumCode === "string" && self2.datumCode !== "WGS84") {
    self2.datumCode = self2.datumCode.toLowerCase();
  }
  self2["projStr"] = defData;
  return self2;
}

// node_modules/wkt-parser/util.js
var D2R2 = 0.017453292519943295;
function d2r(input) {
  return input * D2R2;
}
function isEquidistantCylindrical(projName) {
  return /^(equirectangular|equidistant[ _]cylindrical)/i.test(projName || "");
}
function applyProjectionDefaults(wkt) {
  const normalizedProjName = (wkt.projName || "").toLowerCase().replace(/_/g, " ");
  if (wkt.long0 === void 0 && wkt.longc !== void 0) {
    wkt.long0 = wkt.longc;
  }
  if (!wkt.lat_ts && wkt.lat1 && (normalizedProjName === "stereographic south pole" || normalizedProjName === "polar stereographic (variant b)")) {
    wkt.lat0 = d2r(wkt.lat1 > 0 ? 90 : -90);
    wkt.lat_ts = wkt.lat1;
    delete wkt.lat1;
  } else if (!wkt.lat_ts && wkt.lat0 && (normalizedProjName === "polar stereographic" || normalizedProjName === "polar stereographic (variant a)")) {
    wkt.lat_ts = wkt.lat0;
    wkt.lat0 = d2r(wkt.lat0 > 0 ? 90 : -90);
    delete wkt.lat1;
  } else if (wkt.lat_ts === void 0 && wkt.lat1 !== void 0 && isEquidistantCylindrical(wkt.projName)) {
    wkt.lat_ts = wkt.lat1;
    delete wkt.lat1;
  }
}

// node_modules/wkt-parser/PROJJSONBuilder.js
var PROJJSONBuilderBase = class {
  static getId(node) {
    const idNode = node.find((child) => Array.isArray(child) && child[0] === "ID");
    if (idNode && idNode.length >= 3) {
      return {
        authority: idNode[1],
        code: this.parseCode(idNode[2])
      };
    }
    return null;
  }
  // PROJJSON codes are integers, or strings for codes like IGNF:LURESG
  static parseCode(code) {
    return /^-?\d+$/.test(code) ? parseInt(code, 10) : code;
  }
  static convertUnit(node, type = "unit") {
    if (!node || node.length < 3) {
      return { type, name: "unknown", conversion_factor: null };
    }
    const name = node[1];
    const conversionFactor = parseFloat(node[2]) || null;
    const idNode = node.find((child) => Array.isArray(child) && child[0] === "ID");
    const id = idNode ? {
      authority: idNode[1],
      code: this.parseCode(idNode[2])
    } : null;
    return {
      type,
      name,
      conversion_factor: conversionFactor,
      id
    };
  }
  static convertAxis(node) {
    const name = node[1] || "Unknown";
    let direction2;
    const abbreviationMatch = name.match(/^\((.)\)$/);
    if (abbreviationMatch) {
      const abbreviation = abbreviationMatch[1].toUpperCase();
      if (abbreviation === "E") direction2 = "east";
      else if (abbreviation === "N") direction2 = "north";
      else if (abbreviation === "U") direction2 = "up";
      else if (node[2]) direction2 = node[2];
      else throw new Error(`Unknown axis abbreviation: ${abbreviation}`);
    } else {
      direction2 = node[2] || "unknown";
    }
    const orderNode = node.find((child) => Array.isArray(child) && child[0] === "ORDER");
    const order2 = orderNode ? parseInt(orderNode[1], 10) : null;
    const unitNode = node.find(
      (child) => Array.isArray(child) && (child[0] === "LENGTHUNIT" || child[0] === "ANGLEUNIT" || child[0] === "SCALEUNIT")
    );
    const unit = this.convertUnit(unitNode);
    return {
      name,
      direction: direction2,
      // Use the valid PROJJSON direction value
      unit,
      order: order2
    };
  }
  static extractAxes(node) {
    return node.filter((child) => Array.isArray(child) && child[0] === "AXIS").map((axis) => this.convertAxis(axis)).sort((a2, b2) => (a2.order || 0) - (b2.order || 0));
  }
  // A prime meridian without a unit takes the angle unit of its CRS (ISO 19162, 8.2.2).
  // Like PROJ, write the longitude as a number in degrees, or as a value with a unit.
  static convertPrimeMeridianLongitude(primem, crsAngleUnitNode) {
    const value = parseFloat(primem[2]);
    const unitNode = primem.find(
      (child) => Array.isArray(child) && (child[0] === "ANGLEUNIT" || child[0] === "UNIT")
    ) || crsAngleUnitNode;
    const unit = this.convertUnit(unitNode, "AngularUnit");
    if (!unit.conversion_factor || Math.abs(unit.conversion_factor / d2r(1) - 1) < 1e-9) {
      return value;
    }
    return { value, unit };
  }
  static convert(node, result = {}) {
    switch (node[0]) {
      case "PROJCRS":
        result.type = "ProjectedCRS";
        result.name = node[1];
        const baseCrsNode = node.find(
          (child) => Array.isArray(child) && (child[0] === "BASEGEOGCRS" || child[0] === "BASEGEODCRS")
        );
        result.base_crs = baseCrsNode ? this.convert(baseCrsNode) : null;
        result.conversion = node.find((child) => Array.isArray(child) && child[0] === "CONVERSION") ? this.convert(node.find((child) => Array.isArray(child) && child[0] === "CONVERSION")) : null;
        const csNode = node.find((child) => Array.isArray(child) && child[0] === "CS");
        if (csNode) {
          result.coordinate_system = {
            subtype: csNode[1],
            axis: this.extractAxes(node)
          };
        }
        const lengthUnitNode = node.find((child) => Array.isArray(child) && child[0] === "LENGTHUNIT");
        if (lengthUnitNode) {
          const unit2 = this.convertUnit(lengthUnitNode);
          result.coordinate_system.unit = unit2;
        }
        result.id = this.getId(node);
        break;
      case "BASEGEOGCRS":
      case "BASEGEODCRS":
      case "GEOGCRS":
      case "GEODCRS":
        result.type = node[0] === "GEODCRS" ? "GeodeticCRS" : "GeographicCRS";
        result.name = node[1];
        const datumOrEnsembleNode = node.find(
          (child) => Array.isArray(child) && (child[0] === "DATUM" || child[0] === "ENSEMBLE")
        );
        if (datumOrEnsembleNode) {
          const datumOrEnsemble = this.convert(datumOrEnsembleNode);
          if (datumOrEnsembleNode[0] === "ENSEMBLE") {
            result.datum_ensemble = datumOrEnsemble;
          } else {
            result.datum = datumOrEnsemble;
          }
          const primem = node.find((child) => Array.isArray(child) && child[0] === "PRIMEM");
          if (primem && primem[1] !== "Greenwich") {
            datumOrEnsemble.prime_meridian = {
              name: primem[1],
              longitude: this.convertPrimeMeridianLongitude(
                primem,
                node.find((child) => Array.isArray(child) && child[0] === "ANGLEUNIT")
              )
            };
          }
        }
        const geogCsNode = node.find((child) => Array.isArray(child) && child[0] === "CS");
        result.coordinate_system = {
          subtype: geogCsNode ? geogCsNode[1] : "ellipsoidal",
          axis: this.extractAxes(node)
        };
        result.id = this.getId(node);
        break;
      case "VERTCRS":
        result.type = "VerticalCRS";
        result.name = node[1];
        result.coordinate_system = { subtype: "vertical", axis: this.extractAxes(node) };
        result.id = this.getId(node);
        break;
      case "DATUM":
        result.type = "GeodeticReferenceFrame";
        result.name = node[1];
        result.ellipsoid = node.find((child) => Array.isArray(child) && child[0] === "ELLIPSOID") ? this.convert(node.find((child) => Array.isArray(child) && child[0] === "ELLIPSOID")) : null;
        break;
      case "ENSEMBLE":
        result.type = "DatumEnsemble";
        result.name = node[1];
        result.members = node.filter((child) => Array.isArray(child) && child[0] === "MEMBER").map((member) => ({
          type: "DatumEnsembleMember",
          name: member[1],
          id: this.getId(member)
          // Extract ID as { authority, code }
        }));
        const accuracyNode = node.find((child) => Array.isArray(child) && child[0] === "ENSEMBLEACCURACY");
        if (accuracyNode) {
          result.accuracy = parseFloat(accuracyNode[1]);
        }
        const ellipsoidNode = node.find((child) => Array.isArray(child) && child[0] === "ELLIPSOID");
        if (ellipsoidNode) {
          result.ellipsoid = this.convert(ellipsoidNode);
        }
        result.id = this.getId(node);
        break;
      case "ELLIPSOID":
        result.type = "Ellipsoid";
        result.name = node[1];
        result.semi_major_axis = parseFloat(node[2]);
        result.inverse_flattening = parseFloat(node[3]);
        const ellipsoidUnitNode = node.find((child) => Array.isArray(child) && child[0] === "LENGTHUNIT");
        if (ellipsoidUnitNode) {
          this.convert(ellipsoidUnitNode, result);
        }
        break;
      case "CONVERSION":
        result.type = "Conversion";
        result.name = node[1];
        result.method = node.find((child) => Array.isArray(child) && child[0] === "METHOD") ? this.convert(node.find((child) => Array.isArray(child) && child[0] === "METHOD")) : null;
        result.parameters = node.filter((child) => Array.isArray(child) && child[0] === "PARAMETER").map((param) => this.convert(param));
        break;
      case "METHOD":
        result.type = "Method";
        result.name = node[1];
        result.id = this.getId(node);
        break;
      case "PARAMETER":
        result.type = "Parameter";
        result.name = node[1];
        result.value = parseFloat(node[2]);
        result.unit = this.convertUnit(
          node.find(
            (child) => Array.isArray(child) && (child[0] === "LENGTHUNIT" || child[0] === "ANGLEUNIT" || child[0] === "SCALEUNIT")
          )
        );
        result.id = this.getId(node);
        break;
      case "COMPOUNDCRS":
        result.type = "CompoundCRS";
        result.name = node[1];
        result.components = node.slice(2).filter((child) => Array.isArray(child) && child[0].endsWith("CRS")).map((child) => this.convert(child));
        result.id = this.getId(node);
        break;
      case "BOUNDCRS":
        result.type = "BoundCRS";
        const sourceCrsNode = node.find((child) => Array.isArray(child) && child[0] === "SOURCECRS");
        if (sourceCrsNode) {
          const sourceCrsContent = sourceCrsNode.find((child) => Array.isArray(child));
          result.source_crs = sourceCrsContent ? this.convert(sourceCrsContent) : null;
        }
        const targetCrsNode = node.find((child) => Array.isArray(child) && child[0] === "TARGETCRS");
        if (targetCrsNode) {
          const targetCrsContent = targetCrsNode.find((child) => Array.isArray(child));
          result.target_crs = targetCrsContent ? this.convert(targetCrsContent) : null;
        }
        const transformationNode = node.find((child) => Array.isArray(child) && child[0] === "ABRIDGEDTRANSFORMATION");
        if (transformationNode) {
          result.transformation = this.convert(transformationNode);
        } else {
          result.transformation = null;
        }
        break;
      case "ABRIDGEDTRANSFORMATION":
        result.type = "Transformation";
        result.name = node[1];
        result.method = node.find((child) => Array.isArray(child) && child[0] === "METHOD") ? this.convert(node.find((child) => Array.isArray(child) && child[0] === "METHOD")) : null;
        result.parameters = node.filter((child) => Array.isArray(child) && (child[0] === "PARAMETER" || child[0] === "PARAMETERFILE")).map((param) => {
          if (param[0] === "PARAMETER") {
            return this.convert(param);
          } else if (param[0] === "PARAMETERFILE") {
            return {
              name: param[1],
              value: param[2],
              id: {
                "authority": "EPSG",
                "code": 8656
              }
            };
          }
        });
        if (result.parameters.length === 7) {
          const scaleDifference = result.parameters[6];
          if (scaleDifference.name === "Scale difference" && !scaleDifference.unit.conversion_factor) {
            scaleDifference.value = Math.round((scaleDifference.value - 1) * 1e12) / 1e6;
            scaleDifference.unit = { type: "ScaleUnit", name: "parts per million", conversion_factor: 1e-6, id: null };
          }
        }
        result.id = this.getId(node);
        break;
      case "AXIS":
        if (!result.coordinate_system) {
          result.coordinate_system = { type: "unspecified", axis: [] };
        }
        result.coordinate_system.axis.push(this.convertAxis(node));
        break;
      case "LENGTHUNIT":
        const unit = this.convertUnit(node, "LinearUnit");
        if (result.coordinate_system && result.coordinate_system.axis) {
          result.coordinate_system.axis.forEach((axis) => {
            if (!axis.unit) {
              axis.unit = unit;
            }
          });
        }
        if (unit.conversion_factor && unit.conversion_factor !== 1) {
          if (result.semi_major_axis) {
            result.semi_major_axis = {
              value: result.semi_major_axis,
              unit
            };
          }
        }
        break;
      default:
        result.keyword = node[0];
        break;
    }
    return result;
  }
};
var PROJJSONBuilder_default = PROJJSONBuilderBase;

// node_modules/wkt-parser/buildPROJJSON.js
function upperCaseKeywords(node) {
  node[0] = node[0].toUpperCase();
  for (var i2 = 1; i2 < node.length; i2++) {
    if (Array.isArray(node[i2])) {
      upperCaseKeywords(node[i2]);
    }
  }
}
var preferredKeywords = {
  GEODETICCRS: "GEODCRS",
  GEOGRAPHICCRS: "GEOGCRS",
  PROJECTEDCRS: "PROJCRS",
  GEODETICDATUM: "DATUM",
  TRF: "DATUM",
  SPHEROID: "ELLIPSOID",
  PRIMEMERIDIAN: "PRIMEM",
  PROJECTION: "METHOD",
  VERTICALCRS: "VERTCRS",
  VERTICALDATUM: "VDATUM",
  VRF: "VDATUM",
  ENGINEERINGCRS: "ENGCRS",
  ENGINEERINGDATUM: "EDATUM",
  PARAMETRICDATUM: "PDATUM",
  TIMEDATUM: "TDATUM",
  TEMPORALQUANTITY: "TIMEUNIT"
};
function usePreferredKeywords(node) {
  node[0] = preferredKeywords[node[0]] || node[0];
  for (var i2 = 1; i2 < node.length; i2++) {
    if (Array.isArray(node[i2])) {
      usePreferredKeywords(node[i2]);
    }
  }
}
function buildPROJJSON(root) {
  upperCaseKeywords(root);
  usePreferredKeywords(root);
  return PROJJSONBuilder_default.convert(root);
}

// node_modules/wkt-parser/detectWKTVersion.js
function detectWKTVersion(wkt) {
  const normalizedWKT = wkt.toUpperCase();
  if (normalizedWKT.includes("PROJCRS") || normalizedWKT.includes("GEOGCRS") || normalizedWKT.includes("BOUNDCRS") || normalizedWKT.includes("VERTCRS") || normalizedWKT.includes("LENGTHUNIT") || normalizedWKT.includes("ANGLEUNIT") || normalizedWKT.includes("SCALEUNIT")) {
    return "WKT2";
  }
  if (normalizedWKT.includes("PROJCS") || normalizedWKT.includes("GEOGCS") || normalizedWKT.includes("LOCAL_CS") || normalizedWKT.includes("VERT_CS") || normalizedWKT.includes("UNIT")) {
    return "WKT1";
  }
  return "WKT1";
}

// node_modules/wkt-parser/parser.js
var parser_default = parseString;
var NEUTRAL = 1;
var KEYWORD = 2;
var NUMBER = 3;
var QUOTED = 4;
var AFTERQUOTE = 5;
var ENDED = -1;
var MAX_DEPTH = 100;
var whitespace = /\s/;
var latin = /[A-Za-z]/;
var keyword = /[A-Za-z84_]/;
var endThings = /[,\])]/;
var digets = /[\d\.Ee\-\+]/;
function Parser(text) {
  if (typeof text !== "string") {
    throw new Error("not a string");
  }
  this.text = text.trim();
  this.level = 0;
  this.place = 0;
  this.root = null;
  this.stack = [];
  this.currentObject = null;
  this.state = NEUTRAL;
}
Parser.prototype.readCharicter = function() {
  var char = this.text[this.place++];
  if (this.state !== QUOTED) {
    while (whitespace.test(char)) {
      if (this.place >= this.text.length) {
        return;
      }
      char = this.text[this.place++];
    }
  }
  switch (this.state) {
    case NEUTRAL:
      return this.neutral(char);
    case KEYWORD:
      return this.keyword(char);
    case QUOTED:
      return this.quoted(char);
    case AFTERQUOTE:
      return this.afterquote(char);
    case NUMBER:
      return this.number(char);
    case ENDED:
      return;
  }
};
Parser.prototype.afterquote = function(char) {
  if (char === '"') {
    this.word += '"';
    this.state = QUOTED;
    return;
  }
  if (endThings.test(char)) {
    this.word = this.word.trim();
    this.afterItem(char);
    return;
  }
  throw new Error(`havn't handled "` + char + '" in afterquote yet, index ' + this.place);
};
Parser.prototype.afterItem = function(char) {
  if (char === ",") {
    if (this.word !== null) {
      this.currentObject.push(this.word);
    }
    this.word = null;
    this.state = NEUTRAL;
    return;
  }
  if (char === "]" || char === ")") {
    this.level--;
    if (this.word !== null) {
      this.currentObject.push(this.word);
      this.word = null;
    }
    this.state = NEUTRAL;
    this.currentObject = this.stack.pop();
    if (!this.currentObject) {
      this.state = ENDED;
    }
    return;
  }
};
Parser.prototype.number = function(char) {
  if (digets.test(char)) {
    this.word += char;
    return;
  }
  if (endThings.test(char)) {
    this.word = parseFloat(this.word);
    this.afterItem(char);
    return;
  }
  throw new Error(`havn't handled "` + char + '" in number yet, index ' + this.place);
};
Parser.prototype.quoted = function(char) {
  if (char === '"') {
    this.state = AFTERQUOTE;
    return;
  }
  this.word += char;
  return;
};
Parser.prototype.keyword = function(char) {
  if (keyword.test(char)) {
    this.word += char;
    return;
  }
  if (char === "[" || char === "(") {
    var newObjects = [];
    newObjects.push(this.word);
    if (++this.level > MAX_DEPTH) {
      throw new Error("WKT is nested too deeply, index " + this.place);
    }
    if (this.root === null) {
      this.root = newObjects;
    } else {
      this.currentObject.push(newObjects);
    }
    this.stack.push(this.currentObject);
    this.currentObject = newObjects;
    this.state = NEUTRAL;
    return;
  }
  if (endThings.test(char)) {
    this.afterItem(char);
    return;
  }
  throw new Error(`havn't handled "` + char + '" in keyword yet, index ' + this.place);
};
Parser.prototype.neutral = function(char) {
  if (latin.test(char)) {
    this.word = char;
    this.state = KEYWORD;
    return;
  }
  if (char === '"') {
    this.word = "";
    this.state = QUOTED;
    return;
  }
  if (digets.test(char)) {
    this.word = char;
    this.state = NUMBER;
    return;
  }
  if (endThings.test(char)) {
    this.afterItem(char);
    return;
  }
  throw new Error(`havn't handled "` + char + '" in neutral yet, index ' + this.place);
};
Parser.prototype.output = function() {
  while (this.place < this.text.length) {
    this.readCharicter();
  }
  if (this.state === ENDED) {
    return this.root;
  }
  throw new Error('unable to parse string "' + this.text + '". State is ' + this.state);
};
function parseString(txt) {
  var parser = new Parser(txt);
  return parser.output();
}

// node_modules/wkt-parser/process.js
function mapit(obj, key, value) {
  if (Array.isArray(key)) {
    value.unshift(key);
    key = null;
  }
  var thing = key ? {} : obj;
  var out = value.reduce(function(newObj, item) {
    sExpr(item, newObj);
    return newObj;
  }, thing);
  if (key) {
    obj[key] = out;
  }
}
function sExpr(v, obj) {
  if (!Array.isArray(v)) {
    obj[v] = true;
    return;
  }
  var key = v.shift();
  if (key === "PARAMETER") {
    key = v.shift();
  }
  if (v.length === 1) {
    if (Array.isArray(v[0])) {
      obj[key] = {};
      sExpr(v[0], obj[key]);
      return;
    }
    obj[key] = v[0];
    return;
  }
  if (!v.length) {
    obj[key] = true;
    return;
  }
  if (key === "TOWGS84") {
    obj[key] = v;
    return;
  }
  if (key === "AXIS") {
    if (!(key in obj)) {
      obj[key] = [];
    }
    obj[key].push(v);
    return;
  }
  if (!Array.isArray(key)) {
    obj[key] = {};
  }
  var i2;
  switch (key) {
    case "UNIT":
    case "PRIMEM":
    case "VERT_DATUM":
      obj[key] = {
        name: v[0].toLowerCase(),
        convert: v[1]
      };
      if (v.length === 3) {
        sExpr(v[2], obj[key]);
      }
      return;
    case "SPHEROID":
    case "ELLIPSOID":
      obj[key] = {
        name: v[0],
        a: v[1],
        rf: v[2]
      };
      if (v.length === 4) {
        sExpr(v[3], obj[key]);
      }
      return;
    case "EDATUM":
    case "ENGINEERINGDATUM":
    case "LOCAL_DATUM":
    case "DATUM":
    case "VERT_CS":
    case "VERTCRS":
    case "VERTICALCRS":
      v[0] = ["name", v[0]];
      mapit(obj, key, v);
      return;
    case "COMPD_CS":
    case "COMPOUNDCRS":
    case "FITTED_CS":
    // the followings are the crs defined in
    // https://github.com/proj4js/proj4js/blob/1da4ed0b865d0fcb51c136090569210cdcc9019e/lib/parseCode.js#L11
    case "PROJECTEDCRS":
    case "PROJCRS":
    case "GEOGCS":
    case "GEOCCS":
    case "PROJCS":
    case "LOCAL_CS":
    case "GEODCRS":
    case "GEODETICCRS":
    case "GEODETICDATUM":
    case "ENGCRS":
    case "ENGINEERINGCRS":
      v[0] = ["name", v[0]];
      mapit(obj, key, v);
      obj[key].type = key;
      return;
    default:
      i2 = -1;
      while (++i2 < v.length) {
        if (!Array.isArray(v[i2])) {
          return sExpr(v, obj[key]);
        }
      }
      return mapit(obj, key, v);
  }
}

// node_modules/wkt-parser/transformPROJJSON.js
function processUnit(unit) {
  let result = { units: null, to_meter: void 0 };
  if (typeof unit === "string") {
    result.units = unit.toLowerCase();
    if (result.units === "metre") {
      result.units = "meter";
    }
    if (result.units === "meter") {
      result.to_meter = 1;
    }
  } else if (unit && unit.name) {
    result.units = unit.name.toLowerCase();
    if (result.units === "metre") {
      result.units = "meter";
    }
    result.to_meter = unit.conversion_factor;
  }
  return result;
}
function toValue(valueOrObject) {
  if (typeof valueOrObject === "object") {
    return valueOrObject.value * valueOrObject.unit.conversion_factor;
  }
  return valueOrObject;
}
function toRadians(angle) {
  if (typeof angle !== "object") {
    return angle * Math.PI / 180;
  }
  return angle.unit === "degree" ? angle.value * Math.PI / 180 : toValue(angle);
}
var ARC_SECOND = Math.PI / 648e3;
var DATUM_PARAMS_UNITS = [1, 1, 1, ARC_SECOND, ARC_SECOND, ARC_SECOND, 1e-6];
function toDatumParam(param, i2) {
  const unit = param.unit;
  const factor = unit && typeof unit === "object" ? unit.conversion_factor : unit === "degree" ? Math.PI / 180 : unit === "metre" || unit === "unity" ? 1 : null;
  return factor && i2 < DATUM_PARAMS_UNITS.length ? param.value * factor / DATUM_PARAMS_UNITS[i2] : param.value;
}
function isCoordinateFrameRotation(method) {
  if (!method) {
    return false;
  }
  if (method.id && method.id.authority === "EPSG") {
    return [9607, 1032, 1038].includes(Number(method.id.code));
  }
  return /^Coordinate Frame rotation\b/i.test(method.name);
}
function calculateEllipsoid(value, result) {
  if (value.ellipsoid.radius) {
    result.a = value.ellipsoid.radius;
    result.rf = 0;
  } else {
    result.a = toValue(value.ellipsoid.semi_major_axis);
    if (value.ellipsoid.inverse_flattening !== void 0) {
      result.rf = value.ellipsoid.inverse_flattening;
    } else if (value.ellipsoid.semi_major_axis !== void 0 && value.ellipsoid.semi_minor_axis !== void 0) {
      result.rf = result.a / (result.a - toValue(value.ellipsoid.semi_minor_axis));
    }
  }
}
function isHorizontalCRS(crs) {
  if (crs.type === "BoundCRS") {
    return Boolean(crs.source_crs) && isHorizontalCRS(crs.source_crs);
  }
  if (crs.type === "GeodeticCRS") {
    return !crs.coordinate_system || crs.coordinate_system.subtype !== "Cartesian";
  }
  return crs.type === "GeographicCRS" || crs.type === "ProjectedCRS";
}
function transformPROJJSON(projjson, result = {}) {
  if (!projjson || typeof projjson !== "object") {
    return projjson;
  }
  if (projjson.type === "CompoundCRS") {
    const horizontal = (projjson.components || []).find(isHorizontalCRS);
    return horizontal ? transformPROJJSON(horizontal, result) : result;
  }
  if (projjson.type === "BoundCRS") {
    transformPROJJSON(projjson.source_crs, result);
    if (projjson.transformation) {
      if (projjson.transformation.method && projjson.transformation.method.name === "NTv2") {
        result.nadgrids = projjson.transformation.parameters[0].value;
      } else {
        result.datum_params = projjson.transformation.parameters.map(toDatumParam);
        if (result.datum_params.length >= 6 && isCoordinateFrameRotation(projjson.transformation.method)) {
          for (let i2 = 3; i2 < 6; ++i2) {
            result.datum_params[i2] = -result.datum_params[i2];
          }
        }
      }
    }
    return result;
  }
  Object.keys(projjson).forEach((key) => {
    const value = projjson[key];
    if (value === null) {
      return;
    }
    switch (key) {
      case "name":
        if (result.srsCode) {
          break;
        }
        result.name = value;
        result.srsCode = value;
        break;
      case "type":
        if (value === "GeographicCRS") {
          result.projName = "longlat";
        } else if (value === "GeodeticCRS") {
          if (projjson.coordinate_system && projjson.coordinate_system.subtype === "Cartesian") {
            result.projName = "geocent";
          } else {
            result.projName = "longlat";
          }
        } else if (value === "ProjectedCRS" && projjson.conversion && projjson.conversion.method) {
          result.projName = projjson.conversion.method.name;
        }
        break;
      case "datum":
      case "datum_ensemble":
        if (value.ellipsoid) {
          result.ellps = value.ellipsoid.name;
          calculateEllipsoid(value, result);
        }
        if (value.prime_meridian) {
          result.from_greenwich = toRadians(value.prime_meridian.longitude);
        }
        break;
      case "ellipsoid":
        result.ellps = value.name;
        calculateEllipsoid(value, result);
        break;
      case "prime_meridian":
        result.long0 = toRadians(value.longitude || 0);
        break;
      case "coordinate_system":
        if (value.axis) {
          const directionMap = {
            "east": "e",
            "north": "n",
            "west": "w",
            "south": "s",
            "up": "u",
            "down": "d",
            "geocentricx": "e",
            "geocentricy": "n",
            "geocentricz": "u"
          };
          const mapped = value.axis.map((axis) => directionMap[axis.direction.toLowerCase()]);
          if (mapped.every(Boolean)) {
            result.axis = mapped.join("");
            if (result.axis.length === 2) {
              result.axis += "u";
            }
          }
          if (value.unit) {
            const { units, to_meter } = processUnit(value.unit);
            result.units = units;
            result.to_meter = to_meter;
          } else if (value.axis[0] && value.axis[0].unit) {
            const { units, to_meter } = processUnit(value.axis[0].unit);
            result.units = units;
            result.to_meter = to_meter;
          }
        }
        break;
      case "id":
        if (value.authority && value.code) {
          result.title = value.authority + ":" + value.code;
        }
        break;
      case "conversion":
        if (value.method && value.method.name) {
          result.projName = value.method.name;
        }
        if (value.parameters) {
          value.parameters.forEach((param) => {
            const paramName = param.name.toLowerCase().replace(/\s+/g, "_");
            const paramValue = param.value;
            if (param.unit && param.unit.conversion_factor) {
              result[paramName] = paramValue * param.unit.conversion_factor;
            } else if (param.unit === "degree") {
              result[paramName] = paramValue * Math.PI / 180;
            } else {
              result[paramName] = paramValue;
            }
          });
        }
        break;
      case "unit":
        if (value.name) {
          result.units = value.name.toLowerCase();
          if (result.units === "metre") {
            result.units = "meter";
          }
        }
        if (value.conversion_factor) {
          result.to_meter = value.conversion_factor;
        }
        break;
      case "base_crs":
        transformPROJJSON(value, result);
        result.datumCode = value.id ? value.id.authority + "_" + value.id.code : value.name;
        break;
      default:
        break;
    }
  });
  if (!result.datumCode && (projjson.type === "GeographicCRS" || projjson.type === "GeodeticCRS") && projjson.id) {
    result.datumCode = projjson.id.authority + "_" + projjson.id.code;
  }
  if (result.latitude_of_false_origin !== void 0) {
    result.lat0 = result.latitude_of_false_origin;
  }
  if (result.longitude_of_false_origin !== void 0) {
    result.long0 = result.longitude_of_false_origin;
  }
  if (result.latitude_of_standard_parallel !== void 0) {
    result.lat0 = result.latitude_of_standard_parallel;
    result.lat1 = result.latitude_of_standard_parallel;
  }
  if (result.latitude_of_1st_standard_parallel !== void 0) {
    result.lat1 = result.latitude_of_1st_standard_parallel;
  }
  if (result.latitude_of_2nd_standard_parallel !== void 0) {
    result.lat2 = result.latitude_of_2nd_standard_parallel;
  }
  if (result.latitude_of_projection_centre !== void 0) {
    result.lat0 = result.latitude_of_projection_centre;
  }
  if (result.longitude_of_projection_centre !== void 0) {
    result.longc = result.longitude_of_projection_centre;
  }
  if (result.easting_at_false_origin !== void 0) {
    result.x0 = result.easting_at_false_origin;
  }
  if (result.northing_at_false_origin !== void 0) {
    result.y0 = result.northing_at_false_origin;
  }
  if (result.latitude_of_natural_origin !== void 0) {
    result.lat0 = result.latitude_of_natural_origin;
  }
  if (result.longitude_of_natural_origin !== void 0) {
    result.long0 = result.longitude_of_natural_origin;
  }
  if (result.longitude_of_origin !== void 0) {
    result.long0 = result.longitude_of_origin;
  }
  if (result.false_easting !== void 0) {
    result.x0 = result.false_easting;
  }
  if (result.easting_at_projection_centre) {
    result.x0 = result.easting_at_projection_centre;
  }
  if (result.false_northing !== void 0) {
    result.y0 = result.false_northing;
  }
  if (result.northing_at_projection_centre) {
    result.y0 = result.northing_at_projection_centre;
  }
  if (result.projection_plane_origin_height !== void 0) {
    result.h = result.projection_plane_origin_height;
  }
  if (result.satellite_height !== void 0) {
    result.h = result.satellite_height;
  }
  if (result.viewpoint_height !== void 0) {
    result.h = result.viewpoint_height;
  }
  if (result.standard_parallel_1 !== void 0) {
    result.lat1 = result.standard_parallel_1;
  }
  if (result.standard_parallel_2 !== void 0) {
    result.lat2 = result.standard_parallel_2;
  }
  if (result.scale_factor_at_natural_origin !== void 0) {
    result.k0 = result.scale_factor_at_natural_origin;
  }
  if (result.scale_factor_at_projection_centre !== void 0) {
    result.k0 = result.scale_factor_at_projection_centre;
  }
  if (result.scale_factor_on_pseudo_standard_parallel !== void 0) {
    result.k0 = result.scale_factor_on_pseudo_standard_parallel;
  }
  if (result.azimuth !== void 0) {
    result.alpha = result.azimuth;
  }
  if (result.azimuth_at_projection_centre !== void 0) {
    result.alpha = result.azimuth_at_projection_centre;
  }
  if (result.angle_from_rectified_to_skew_grid) {
    result.rectified_grid_angle = result.angle_from_rectified_to_skew_grid;
  }
  if (result.long0 === void 0 && result.central_meridian !== void 0) {
    result.long0 = result.central_meridian;
  }
  if (result.lat0 === void 0 && result.latitude_of_origin !== void 0) {
    result.lat0 = result.latitude_of_origin;
  }
  if (result.lat0 === void 0 && result.latitude_of_center !== void 0) {
    result.lat0 = result.latitude_of_center;
  }
  if (result.longc === void 0 && result.longitude_of_center !== void 0) {
    result.longc = result.longitude_of_center;
  }
  if (result.k0 === void 0 && result.scale_factor !== void 0) {
    result.k0 = result.scale_factor;
  }
  applyProjectionDefaults(result);
  return result;
}

// node_modules/wkt-parser/index.js
var knownTypes = [
  "PROJECTEDCRS",
  "PROJCRS",
  "GEOGCS",
  "GEOCCS",
  "PROJCS",
  "LOCAL_CS",
  "GEODCRS",
  "GEODETICCRS",
  "GEODETICDATUM",
  "ENGCRS",
  "ENGINEERINGCRS"
];
var projectionProperties = [
  "projName",
  "axis",
  "units",
  "to_meter",
  "datumCode",
  "datum_params",
  "nadgrids",
  "ellps",
  "from_greenwich",
  "a",
  "rf",
  "sphere",
  "k0",
  "x0",
  "y0",
  "long0",
  "longc",
  "lat0",
  "lat1",
  "lat2",
  "lat_ts",
  "alpha",
  "rectified_grid_angle"
];
function rename(obj, params2) {
  var outName = params2[0];
  var inName = params2[1];
  if (!(outName in obj) && inName in obj) {
    obj[outName] = obj[inName];
    if (params2.length === 3) {
      obj[outName] = params2[2](obj[outName]);
    }
  }
}
function cleanWKT(wkt) {
  var keys = Object.keys(wkt);
  for (var i2 = 0, ii = keys.length; i2 < ii; ++i2) {
    var key = keys[i2];
    if (knownTypes.indexOf(key) !== -1) {
      setPropertiesFromWkt(wkt[key]);
    }
    if (typeof wkt[key] === "object") {
      cleanWKT(wkt[key]);
    }
  }
}
function setPropertiesFromWkt(wkt) {
  if (wkt.AUTHORITY) {
    var authority = Object.keys(wkt.AUTHORITY)[0];
    if (authority && authority in wkt.AUTHORITY) {
      wkt.title = authority + ":" + wkt.AUTHORITY[authority];
    }
  }
  if (wkt.type === "GEOGCS") {
    wkt.projName = "longlat";
  } else if (wkt.type === "LOCAL_CS") {
    wkt.projName = "identity";
    wkt.local = true;
  } else {
    if (typeof wkt.PROJECTION === "object") {
      wkt.projName = Object.keys(wkt.PROJECTION)[0];
    } else {
      wkt.projName = wkt.PROJECTION;
    }
  }
  if (wkt.AXIS) {
    var axisOrder = "";
    for (var i2 = 0, ii = wkt.AXIS.length; i2 < ii; ++i2) {
      var axis = [wkt.AXIS[i2][0].toLowerCase(), wkt.AXIS[i2][1].toLowerCase()];
      if (axis[0].indexOf("north") !== -1 || (axis[0] === "y" || axis[0] === "lat") && axis[1] === "north") {
        axisOrder += "n";
      } else if (axis[0].indexOf("south") !== -1 || (axis[0] === "y" || axis[0] === "lat") && axis[1] === "south") {
        axisOrder += "s";
      } else if (axis[0].indexOf("east") !== -1 || (axis[0] === "x" || axis[0] === "lon") && axis[1] === "east") {
        axisOrder += "e";
      } else if (axis[0].indexOf("west") !== -1 || (axis[0] === "x" || axis[0] === "lon") && axis[1] === "west") {
        axisOrder += "w";
      }
    }
    if (axisOrder.length === 2) {
      axisOrder += "u";
    }
    if (axisOrder.length === 3) {
      wkt.axis = axisOrder;
    }
  }
  if (wkt.UNIT) {
    wkt.units = wkt.UNIT.name.toLowerCase();
    if (wkt.units === "metre") {
      wkt.units = "meter";
    }
    if (wkt.UNIT.convert) {
      if (wkt.type === "GEOGCS") {
        if (wkt.DATUM && wkt.DATUM.SPHEROID) {
          wkt.to_meter = wkt.UNIT.convert * wkt.DATUM.SPHEROID.a;
        }
      } else {
        wkt.to_meter = wkt.UNIT.convert;
      }
    }
  }
  var geogcs = wkt.GEOGCS;
  if (wkt.type === "GEOGCS") {
    geogcs = wkt;
  }
  if (geogcs) {
    if (geogcs.PRIMEM && geogcs.PRIMEM.convert) {
      wkt.from_greenwich = d2r(geogcs.PRIMEM.convert);
    }
    if (geogcs.DATUM) {
      wkt.datumCode = geogcs.DATUM.name.toLowerCase();
    } else {
      wkt.datumCode = geogcs.name.toLowerCase();
    }
    if (wkt.datumCode.slice(0, 2) === "d_") {
      wkt.datumCode = wkt.datumCode.slice(2);
    }
    if (wkt.datumCode === "new_zealand_1949") {
      wkt.datumCode = "nzgd49";
    }
    if (wkt.datumCode === "wgs_1984" || wkt.datumCode === "world_geodetic_system_1984") {
      if (wkt.PROJECTION === "Mercator_Auxiliary_Sphere") {
        wkt.sphere = true;
      }
      wkt.datumCode = "wgs84";
    }
    if (wkt.datumCode === "belge_1972") {
      wkt.datumCode = "rnb72";
    }
    if (geogcs.DATUM && geogcs.DATUM.SPHEROID) {
      wkt.ellps = geogcs.DATUM.SPHEROID.name.replace("_19", "").replace(/[Cc]larke\_18/, "clrk");
      if (wkt.ellps.toLowerCase().slice(0, 13) === "international") {
        wkt.ellps = "intl";
      }
      wkt.a = geogcs.DATUM.SPHEROID.a;
      wkt.rf = parseFloat(geogcs.DATUM.SPHEROID.rf);
    }
    if (geogcs.DATUM && geogcs.DATUM.TOWGS84) {
      wkt.datum_params = geogcs.DATUM.TOWGS84;
    }
    if (~wkt.datumCode.indexOf("osgb_1936")) {
      wkt.datumCode = "osgb36";
    }
    if (~wkt.datumCode.indexOf("osni_1952")) {
      wkt.datumCode = "osni52";
    }
    if (~wkt.datumCode.indexOf("tm65") || ~wkt.datumCode.indexOf("geodetic_datum_of_1965")) {
      wkt.datumCode = "ire65";
    }
    if (wkt.datumCode === "ch1903+") {
      wkt.datumCode = "ch1903";
    }
    if (~wkt.datumCode.indexOf("israel")) {
      wkt.datumCode = "isr93";
    }
  }
  if (wkt.b && !isFinite(wkt.b)) {
    wkt.b = wkt.a;
  }
  var angularUnit = geogcs && geogcs.UNIT && geogcs.UNIT.convert;
  var toRadians2 = angularUnit && Math.abs(angularUnit / d2r(1) - 1) > 1e-9 ? function(input) {
    return input * angularUnit;
  } : d2r;
  if (wkt.rectified_grid_angle) {
    wkt.rectified_grid_angle = toRadians2(wkt.rectified_grid_angle);
  }
  function toMeter(input) {
    var ratio = wkt.to_meter || 1;
    return input * ratio;
  }
  var renamer = function(a2) {
    return rename(wkt, a2);
  };
  var list = [
    ["standard_parallel_1", "Standard_Parallel_1"],
    ["standard_parallel_1", "Latitude of 1st standard parallel"],
    ["standard_parallel_2", "Standard_Parallel_2"],
    ["standard_parallel_2", "Latitude of 2nd standard parallel"],
    ["false_easting", "False_Easting"],
    ["false_easting", "False easting"],
    ["false-easting", "Easting at false origin"],
    ["false_northing", "False_Northing"],
    ["false_northing", "False northing"],
    ["false_northing", "Northing at false origin"],
    ["central_meridian", "Central_Meridian"],
    ["central_meridian", "Longitude of natural origin"],
    ["central_meridian", "Longitude of false origin"],
    ["latitude_of_origin", "Latitude_Of_Origin"],
    ["latitude_of_origin", "Central_Parallel"],
    ["latitude_of_origin", "Latitude of natural origin"],
    ["latitude_of_origin", "Latitude of false origin"],
    ["scale_factor", "Scale_Factor"],
    ["k0", "scale_factor"],
    ["latitude_of_center", "Latitude_Of_Center"],
    ["latitude_of_center", "Latitude_of_center"],
    ["lat0", "latitude_of_center", toRadians2],
    ["longitude_of_center", "Longitude_Of_Center"],
    ["longitude_of_center", "Longitude_of_center"],
    ["longc", "longitude_of_center", toRadians2],
    ["x0", "false_easting", toMeter],
    ["y0", "false_northing", toMeter],
    ["long0", "central_meridian", toRadians2],
    ["lat0", "latitude_of_origin", toRadians2],
    ["lat1", "standard_parallel_1", toRadians2],
    ["lat2", "standard_parallel_2", toRadians2],
    ["h", "Height", toMeter],
    ["azimuth", "Azimuth"],
    ["alpha", "azimuth", toRadians2],
    ["srsCode", "name"]
  ];
  list.forEach(renamer);
  if (!isEquidistantCylindrical(wkt.projName)) {
    renamer(["lat0", "standard_parallel_1", toRadians2]);
  }
  applyProjectionDefaults(wkt);
}
function wkt_parser_default(wkt) {
  if (typeof wkt === "object") {
    return transformPROJJSON(wkt);
  }
  const version = detectWKTVersion(wkt);
  var lisp = parser_default(wkt);
  if (version === "WKT2") {
    const projjson = buildPROJJSON(lisp);
    return transformPROJJSON(projjson);
  }
  var type = lisp[0];
  var obj = {};
  sExpr(lisp, obj);
  cleanWKT(obj);
  var result = obj[type];
  if (type === "COMPD_CS") {
    var horizontal = result.PROJCS || result.GEOGCS;
    if (horizontal) {
      projectionProperties.forEach(function(key) {
        if (key in horizontal) {
          result[key] = horizontal[key];
        }
      });
    }
  }
  return result;
}

// node_modules/proj4/lib/defs.js
function defs(name) {
  var that = this;
  if (arguments.length === 2) {
    var def = arguments[1];
    if (typeof def === "string") {
      if (def.charAt(0) === "+") {
        defs[
          /** @type {string} */
          name
        ] = projString_default(arguments[1]);
      } else {
        defs[
          /** @type {string} */
          name
        ] = wkt_parser_default(arguments[1]);
      }
    } else if (def && typeof def === "object" && !("projName" in def)) {
      defs[
        /** @type {string} */
        name
      ] = wkt_parser_default(arguments[1]);
    } else {
      defs[
        /** @type {string} */
        name
      ] = def;
      if (!def) {
        delete defs[
          /** @type {string} */
          name
        ];
      }
    }
  } else if (arguments.length === 1) {
    if (Array.isArray(name)) {
      return name.map(function(v) {
        if (Array.isArray(v)) {
          return defs.apply(that, v);
        } else {
          return defs(v);
        }
      });
    } else if (typeof name === "string") {
      if (name in defs) {
        return defs[name];
      }
    } else if ("EPSG" in name) {
      defs["EPSG:" + name.EPSG] = name;
    } else if ("ESRI" in name) {
      defs["ESRI:" + name.ESRI] = name;
    } else if ("IAU2000" in name) {
      defs["IAU2000:" + name.IAU2000] = name;
    } else {
      console.log(name);
    }
    return;
  }
}
global_default(defs);
var defs_default = defs;

// node_modules/proj4/lib/parseCode.js
function testObj(code) {
  return typeof code === "string";
}
function testDef(code) {
  return code in defs_default;
}
function testWKT(code) {
  return code.indexOf("+") !== 0 && (code.indexOf("[") !== -1 || code.indexOf("(") !== -1) || typeof code === "object" && !("srsCode" in code);
}
var codes = ["3857", "900913", "3785", "102113"];
function checkMercator(item) {
  if (item.title) {
    return item.title.toLowerCase().indexOf("epsg:") === 0 && codes.indexOf(item.title.substr(5)) > -1;
  }
  var auth = match(item, "authority");
  if (!auth) {
    return;
  }
  var code = match(auth, "epsg");
  return code && codes.indexOf(code) > -1;
}
function checkProjStr(item) {
  var ext = match(item, "extension");
  if (!ext) {
    return;
  }
  return match(ext, "proj4");
}
function testProj(code) {
  return code[0] === "+";
}
function parse(code) {
  let out;
  if (testObj(code)) {
    if (testDef(code)) {
      out = defs_default[code];
    } else if (testWKT(code)) {
      out = wkt_parser_default(code);
      var maybeProjStr = checkProjStr(out);
      if (maybeProjStr) {
        out = projString_default(maybeProjStr);
      }
    } else if (testProj(code)) {
      out = projString_default(code);
    }
  } else if (!("projName" in code)) {
    out = wkt_parser_default(code);
  } else {
    out = code;
  }
  return out && checkMercator(out) ? defs_default["EPSG:3857"] : out;
}
var parseCode_default = parse;

// node_modules/proj4/lib/extend.js
function extend_default(destination, source2) {
  destination = destination || {};
  var value, property;
  if (!source2) {
    return destination;
  }
  for (property in source2) {
    value = source2[property];
    if (value !== void 0) {
      destination[property] = value;
    }
  }
  return destination;
}

// node_modules/proj4/lib/common/msfnz.js
function msfnz_default(eccent, sinphi, cosphi) {
  var con = eccent * sinphi;
  return cosphi / Math.sqrt(1 - con * con);
}

// node_modules/proj4/lib/common/sign.js
function sign_default(x) {
  return x < 0 ? -1 : 1;
}

// node_modules/proj4/lib/common/adjust_lon.js
function adjust_lon_default(x, skipAdjust) {
  if (skipAdjust) {
    return x;
  }
  return Math.abs(x) <= SPI ? x : x - sign_default(x) * TWO_PI;
}

// node_modules/proj4/lib/common/tsfnz.js
function tsfnz_default(eccent, phi, sinphi) {
  var con = eccent * sinphi;
  var com = 0.5 * eccent;
  con = Math.pow((1 - con) / (1 + con), com);
  return Math.tan(0.5 * (HALF_PI - phi)) / con;
}

// node_modules/proj4/lib/common/phi2z.js
function phi2z_default(eccent, ts) {
  var eccnth = 0.5 * eccent;
  var con, dphi;
  var phi = HALF_PI - 2 * Math.atan(ts);
  for (var i2 = 0; i2 <= 15; i2++) {
    con = eccent * Math.sin(phi);
    dphi = HALF_PI - 2 * Math.atan(ts * Math.pow((1 - con) / (1 + con), eccnth)) - phi;
    phi += dphi;
    if (Math.abs(dphi) <= 1e-10) {
      return phi;
    }
  }
  return -9999;
}

// node_modules/proj4/lib/projections/merc.js
function init() {
  var con = this.b / this.a;
  this.es = 1 - con * con;
  this.e = Math.sqrt(this.es);
  if (this.lat_ts) {
    if (this.sphere) {
      this.k0 = Math.cos(this.lat_ts);
    } else {
      this.k0 = msfnz_default(this.e, Math.sin(this.lat_ts), Math.cos(this.lat_ts));
    }
  } else {
    if (!this.k0) {
      if (this.k) {
        this.k0 = this.k;
      } else {
        this.k0 = 1;
      }
    }
  }
}
function forward(p2) {
  var lon = p2.x;
  var lat = p2.y;
  if (lat * R2D > 90 && lat * R2D < -90 && lon * R2D > 180 && lon * R2D < -180) {
    return null;
  }
  var x, y2;
  if (Math.abs(Math.abs(lat) - HALF_PI) <= EPSLN) {
    return null;
  } else {
    if (this.sphere) {
      x = this.x0 + this.a * this.k0 * adjust_lon_default(lon - this.long0, this.over);
      y2 = this.y0 + this.a * this.k0 * Math.log(Math.tan(FORTPI + 0.5 * lat));
    } else {
      var sinphi = Math.sin(lat);
      var ts = tsfnz_default(this.e, lat, sinphi);
      x = this.x0 + this.a * this.k0 * adjust_lon_default(lon - this.long0, this.over);
      y2 = this.y0 - this.a * this.k0 * Math.log(ts);
    }
    p2.x = x;
    p2.y = y2;
    return p2;
  }
}
function inverse(p2) {
  var x = p2.x - this.x0;
  var y2 = p2.y - this.y0;
  var lon, lat;
  if (this.sphere) {
    lat = HALF_PI - 2 * Math.atan(Math.exp(-y2 / (this.a * this.k0)));
  } else {
    var ts = Math.exp(-y2 / (this.a * this.k0));
    lat = phi2z_default(this.e, ts);
    if (lat === -9999) {
      return null;
    }
  }
  lon = adjust_lon_default(this.long0 + x / (this.a * this.k0), this.over);
  p2.x = lon;
  p2.y = lat;
  return p2;
}
var names = ["Mercator", "Popular Visualisation Pseudo Mercator", "Mercator_1SP", "Mercator_Auxiliary_Sphere", "Mercator_Variant_A", "merc"];
var merc_default = {
  init,
  forward,
  inverse,
  names
};

// node_modules/proj4/lib/projections/longlat.js
function init2() {
}
function identity(pt) {
  return pt;
}
var names2 = ["longlat", "identity", "lonlat", "latlon", "latlong"];
var longlat_default = {
  init: init2,
  forward: identity,
  inverse: identity,
  names: names2
};

// node_modules/proj4/lib/projections.js
var projs = [merc_default, longlat_default];
var names3 = {};
var projStore = [];
function add(proj, i2) {
  var len = projStore.length;
  if (!proj.names) {
    console.log(i2);
    return true;
  }
  projStore[len] = proj;
  proj.names.forEach(function(n2) {
    names3[n2.toLowerCase()] = len;
  });
  return this;
}
function getNormalizedProjName(n2) {
  return n2.replace(/[-\(\)\s]+/g, " ").trim().replace(/ /g, "_");
}
function get(name) {
  if (!name) {
    return false;
  }
  var n2 = name.toLowerCase();
  if (typeof names3[n2] !== "undefined" && projStore[names3[n2]]) {
    return projStore[names3[n2]];
  }
  n2 = getNormalizedProjName(n2);
  if (n2 in names3 && projStore[names3[n2]]) {
    return projStore[names3[n2]];
  }
}
function start() {
  projs.forEach(add);
}
var projections_default = {
  start,
  add,
  get
};

// node_modules/proj4/lib/constants/Ellipsoid.js
var ellipsoids = {
  MERIT: {
    a: 6378137,
    rf: 298.257,
    ellipseName: "MERIT 1983"
  },
  SGS85: {
    a: 6378136,
    rf: 298.257,
    ellipseName: "Soviet Geodetic System 85"
  },
  GRS80: {
    a: 6378137,
    rf: 298.257222101,
    ellipseName: "GRS 1980(IUGG, 1980)"
  },
  IAU76: {
    a: 6378140,
    rf: 298.257,
    ellipseName: "IAU 1976"
  },
  airy: {
    a: 6377563396e-3,
    b: 635625691e-2,
    ellipseName: "Airy 1830"
  },
  "APL4.9": {
    a: 6378137,
    rf: 298.25,
    ellipseName: "Appl. Physics. 1965"
  },
  NWL9D: {
    a: 6378145,
    rf: 298.25,
    ellipseName: "Naval Weapons Lab., 1965"
  },
  mod_airy: {
    a: 6377340189e-3,
    b: 6356034446e-3,
    ellipseName: "Modified Airy"
  },
  andrae: {
    a: 637710443e-2,
    rf: 300,
    ellipseName: "Andrae 1876 (Den., Iclnd.)"
  },
  danish: {
    a: 63770192563e-4,
    rf: 300,
    ellipseName: "Andrae 1876 (Denmark, Iceland)"
  },
  aust_SA: {
    a: 6378160,
    rf: 298.25,
    ellipseName: "Australian Natl & S. Amer. 1969"
  },
  GRS67: {
    a: 6378160,
    rf: 298.247167427,
    ellipseName: "GRS 67(IUGG 1967)"
  },
  GSK2011: {
    a: 63781365e-1,
    rf: 298.2564151,
    ellipseName: "GSK-2011"
  },
  bessel: {
    a: 6377397155e-3,
    rf: 299.1528128,
    ellipseName: "Bessel 1841"
  },
  bess_nam: {
    a: 6377483865e-3,
    rf: 299.1528128,
    ellipseName: "Bessel 1841 (Namibia)"
  },
  clrk66: {
    a: 63782064e-1,
    b: 63565838e-1,
    ellipseName: "Clarke 1866"
  },
  clrk80: {
    a: 6378249145e-3,
    rf: 293.4663,
    ellipseName: "Clarke 1880 mod."
  },
  clrk80ign: {
    a: 63782492e-1,
    b: 6356515,
    rf: 293.4660213,
    ellipseName: "Clarke 1880 (IGN)"
  },
  clrk58: {
    a: 6378293645208759e-9,
    rf: 294.2606763692654,
    ellipseName: "Clarke 1858"
  },
  CPM: {
    a: 63757387e-1,
    rf: 334.29,
    ellipseName: "Comm. des Poids et Mesures 1799"
  },
  delmbr: {
    a: 6376428,
    rf: 311.5,
    ellipseName: "Delambre 1810 (Belgium)"
  },
  engelis: {
    a: 637813605e-2,
    rf: 298.2566,
    ellipseName: "Engelis 1985"
  },
  evrst30: {
    a: 6377276345e-3,
    rf: 300.8017,
    ellipseName: "Everest 1830"
  },
  evrst48: {
    a: 6377304063e-3,
    rf: 300.8017,
    ellipseName: "Everest 1948"
  },
  evrst56: {
    a: 6377301243e-3,
    rf: 300.8017,
    ellipseName: "Everest 1956"
  },
  evrst69: {
    a: 6377295664e-3,
    rf: 300.8017,
    ellipseName: "Everest 1969"
  },
  evrstSS: {
    a: 6377298556e-3,
    rf: 300.8017,
    ellipseName: "Everest (Sabah & Sarawak)"
  },
  fschr60: {
    a: 6378166,
    rf: 298.3,
    ellipseName: "Fischer (Mercury Datum) 1960"
  },
  fschr60m: {
    a: 6378155,
    rf: 298.3,
    ellipseName: "Fischer 1960"
  },
  fschr68: {
    a: 6378150,
    rf: 298.3,
    ellipseName: "Fischer 1968"
  },
  helmert: {
    a: 6378200,
    rf: 298.3,
    ellipseName: "Helmert 1906"
  },
  hough: {
    a: 6378270,
    rf: 297,
    ellipseName: "Hough"
  },
  intl: {
    a: 6378388,
    rf: 297,
    ellipseName: "International 1909 (Hayford)"
  },
  kaula: {
    a: 6378163,
    rf: 298.24,
    ellipseName: "Kaula 1961"
  },
  lerch: {
    a: 6378139,
    rf: 298.257,
    ellipseName: "Lerch 1979"
  },
  mprts: {
    a: 6397300,
    rf: 191,
    ellipseName: "Maupertius 1738"
  },
  new_intl: {
    a: 63781575e-1,
    b: 63567722e-1,
    ellipseName: "New International 1967"
  },
  plessis: {
    a: 6376523,
    b: 6355863,
    ellipseName: "Plessis 1817 (France)"
  },
  PZ90: {
    a: 6378136,
    rf: 298.25784,
    ellipseName: "PZ-90"
  },
  krass: {
    a: 6378245,
    rf: 298.3,
    ellipseName: "Krassovsky, 1942"
  },
  SEasia: {
    a: 6378155,
    b: 63567733205e-4,
    ellipseName: "Southeast Asia"
  },
  walbeck: {
    a: 6376896,
    b: 63558348467e-4,
    ellipseName: "Walbeck"
  },
  WGS60: {
    a: 6378165,
    rf: 298.3,
    ellipseName: "WGS 60"
  },
  WGS66: {
    a: 6378145,
    rf: 298.25,
    ellipseName: "WGS 66"
  },
  WGS72: {
    a: 6378135,
    rf: 298.26,
    ellipseName: "WGS 72"
  },
  WGS84: {
    a: 6378137,
    rf: 298.257223563,
    ellipseName: "WGS 84"
  },
  sphere: {
    a: 6370997,
    b: 6370997,
    ellipseName: "Normal Sphere (r=6370997)"
  }
};
var Ellipsoid_default = ellipsoids;

// node_modules/proj4/lib/deriveConstants.js
var WGS84 = Ellipsoid_default.WGS84;
function eccentricity(a2, b2, rf, R_A) {
  var a22 = a2 * a2;
  var b22 = b2 * b2;
  var es = (a22 - b22) / a22;
  var e2 = 0;
  if (R_A) {
    a2 *= 1 - es * (SIXTH + es * (RA4 + es * RA6));
    a22 = b22 = a2 * a2;
    es = 0;
  } else {
    e2 = Math.sqrt(es);
  }
  var ep2 = (a22 - b22) / b22;
  return {
    a: a2,
    es,
    e: e2,
    ep2
  };
}
function sphere(a2, b2, rf, ellps, sphere2) {
  if (!a2) {
    var ellipse = match(Ellipsoid_default, ellps);
    if (!ellipse) {
      ellipse = WGS84;
    }
    a2 = ellipse.a;
    b2 = ellipse.b;
    rf = ellipse.rf;
  }
  if (rf && !b2) {
    b2 = (1 - 1 / rf) * a2;
  }
  if (rf === 0 || Math.abs(a2 - b2) < EPSLN) {
    sphere2 = true;
    b2 = a2;
  }
  return {
    a: a2,
    b: b2,
    rf,
    sphere: sphere2
  };
}

// node_modules/proj4/lib/constants/Datum.js
var datums = {
  wgs84: {
    towgs84: "0,0,0",
    ellipse: "WGS84",
    datumName: "WGS84"
  },
  ch1903: {
    towgs84: "674.374,15.056,405.346",
    ellipse: "bessel",
    datumName: "swiss"
  },
  ggrs87: {
    towgs84: "-199.87,74.79,246.62",
    ellipse: "GRS80",
    datumName: "Greek_Geodetic_Reference_System_1987"
  },
  nad83: {
    towgs84: "0,0,0",
    ellipse: "GRS80",
    datumName: "North_American_Datum_1983"
  },
  nad27: {
    nadgrids: "@conus,@alaska,@ntv2_0.gsb,@ntv1_can.dat",
    ellipse: "clrk66",
    datumName: "North_American_Datum_1927"
  },
  potsdam: {
    towgs84: "598.1,73.7,418.2,0.202,0.045,-2.455,6.7",
    ellipse: "bessel",
    datumName: "Potsdam Rauenberg 1950 DHDN"
  },
  carthage: {
    towgs84: "-263.0,6.0,431.0",
    ellipse: "clrk80ign",
    datumName: "Carthage 1934 Tunisia"
  },
  hermannskogel: {
    towgs84: "577.326,90.129,463.919,5.137,1.474,5.297,2.4232",
    ellipse: "bessel",
    datumName: "Hermannskogel"
  },
  mgi: {
    towgs84: "577.326,90.129,463.919,5.137,1.474,5.297,2.4232",
    ellipse: "bessel",
    datumName: "Militar-Geographische Institut"
  },
  osni52: {
    towgs84: "482.530,-130.596,564.557,-1.042,-0.214,-0.631,8.15",
    ellipse: "airy",
    datumName: "Irish National"
  },
  ire65: {
    towgs84: "482.530,-130.596,564.557,-1.042,-0.214,-0.631,8.15",
    ellipse: "mod_airy",
    datumName: "Ireland 1965"
  },
  rassadiran: {
    towgs84: "-133.63,-157.5,-158.62",
    ellipse: "intl",
    datumName: "Rassadiran"
  },
  nzgd49: {
    towgs84: "59.47,-5.04,187.44,0.47,-0.1,1.024,-4.5993",
    ellipse: "intl",
    datumName: "New Zealand Geodetic Datum 1949"
  },
  osgb36: {
    towgs84: "446.448,-125.157,542.060,0.1502,0.2470,0.8421,-20.4894",
    ellipse: "airy",
    datumName: "Ordnance Survey of Great Britain 1936"
  },
  s_jtsk: {
    towgs84: "589,76,480",
    ellipse: "bessel",
    datumName: "S-JTSK (Ferro)"
  },
  beduaram: {
    towgs84: "-106,-87,188",
    ellipse: "clrk80",
    datumName: "Beduaram"
  },
  gunung_segara: {
    towgs84: "-403,684,41",
    ellipse: "bessel",
    datumName: "Gunung Segara Jakarta"
  },
  rnb72: {
    towgs84: "106.869,-52.2978,103.724,-0.33657,0.456955,-1.84218,1",
    ellipse: "intl",
    datumName: "Reseau National Belge 1972"
  },
  amersfoort: {
    towgs84: "565.7381,50.4018,465.2904,-0.395026,0.330772,-1.876073,4.07244",
    ellipse: "bessel",
    datumName: "Amersfoort"
  }
};
var towgs84s = {
  "213.11,9.37,-74.95": "EPSG_5451",
  "-192.986,13.673,-39.309,-0.4099,-2.9332,2.6881,0.43": "IGNF_LURESG IGNF_LUREF IGNF_LURES IGNF_LUXGEO",
  "-119.4248,-303.65872,-11.00061,1.164298,0.174458,1.096259,3.657065": "EPSG_4614",
  "-499,-249,314": "EPSG_4615",
  "-76.822,257.457,-12.817,2.136,-0.033,-2.392,-0.031": "ESRI_37241",
  "-440.296,58.548,296.265,1.128,10.202,4.559,-0.438": "ESRI_37249",
  "-511.151,-181.269,139.609,1.05,2.703,1.798,3.071": "ESRI_37245",
  "24.9,-126.4,-93.2,-0.063,-0.247,-0.041,1.01": "EPSG_4178",
  "-472.29,-5.63,-304.12,0.4362,-0.8374,0.2563,1.8984": "EPSG_4622",
  "126.93,547.94,130.41,-2.7867,5.1612,-0.8584,13.8227": "EPSG_4625 IGNF_MART38 IGNF_MART38G IGNF_MART38GEO IGNF_MARTFD IGNF_MARTFDG",
  "0.023,0.036,-0.068,0.00176,0.00912,-0.01136,0.00439": "EPSG_5252 EPSG_5250 EPSG_5251",
  "597.1,71.4,412.1,0.894,0.068,-1.563,7.58": "EPSG_4314",
  "-178.3,-316.7,-131.5,5.278,6.077,10.979,19.166": "EPSG_4282",
  "-83.11,-97.38,-117.22,0.005693,-0.044698,0.044285,0.1218": "EPSG_4231",
  "-239.749,88.181,30.488,0.263,0.082,1.211,2.229": "EPSG_4274",
  "-180.624,-225.516,173.919,-0.81,-1.898,8.336,16.71006": "EPSG_4134",
  "18.38,192.45,96.82,0.056,-0.142,-0.2,-0.0013": "EPSG_4254",
  "-194.513,-63.978,-25.759,-3.4027,3.756,-3.352,-0.9175": "EPSG_4159",
  "0.072,-0.507,-0.245,0.0183,-0.0003,0.007,-0.0093": "EPSG_4687 EPSG_4998 EPSG_4999",
  "-83.58,-397.54,458.78,-17.595,-2.847,4.256,3.225": "EPSG_4227",
  "599.4,72.4,419.2,-0.062,-0.022,-2.723,6.46": "EPSG_4746",
  "612.4,77,440.2,-0.054,0.057,-2.797,2.55": "EPSG_4745",
  "8.846,-4.394,-1.122,-0.00237,-0.146528,0.130428,0.783926": "EPSG_6311 EPSG_6309 EPSG_6310",
  "565.7381,50.4018,465.2904,-0.395026,0.330772,-1.876073,4.07244": "EPSG_4289",
  "-89.5,-93.8,-123.1,0,0,-0.156,1.2": "EPSG_4230",
  "-123.02,-158.95,-168.47": "EPSG_4154",
  "570.8,85.7,462.8,4.998,1.587,5.261,3.56": "EPSG_4156",
  "482.5,-130.6,564.6,-1.042,-0.214,-0.631,8.15": "EPSG_4299 EPSG_4300 EPSG_4188",
  "33.4,-146.6,-76.3,-0.359,-0.053,0.844,-0.84": "EPSG_4179",
  "-106.8686,52.2978,-103.7239,0.3366,-0.457,1.8422,-1.2747": "EPSG_4313",
  "163.511,127.533,-159.789,0,0,0.814,-0.6": "EPSG_4194",
  "105,326,-102.5,0,0,0.814,-0.6": "EPSG_4195",
  "-45,417,-3.5,0,0,0.814,-0.6": "EPSG_4196",
  "-162.619,-276.959,-161.764,0.067753,-2.243648,-1.158828,-1.094246": "EPSG_4611",
  "137.092,131.66,91.475,-1.9436,-11.5993,-4.3321,-7.4824": "EPSG_4633 IGNF_LIFOU56 IGNF_LIFOU56G",
  "-408.809,366.856,-412.987,1.8842,-0.5308,2.1655,-121.0993": "EPSG_4641 IGNF_MARE53 IGNF_MARE53G",
  "-480.26,-438.32,-643.429,16.3119,20.1721,-4.0349,-111.7002": "EPSG_4643",
  "982.6087,552.753,-540.873,6.681627,-31.611492,-19.848161,16.805": "EPSG_4660",
  "97.295,-263.247,310.882,-1.5999,0.8386,3.1409,13.3259": "EPSG_4662",
  "577.88891,165.22205,391.18289,4.9145,-0.94729,-13.05098,7.78664": "EPSG_3906",
  "-209.3622,-87.8162,404.6198,0.0046,3.4784,0.5805,-1.4547": "EPSG_4307",
  "-76.269,-16.683,68.562,-6.275,10.536,-4.286,-13.686": "EPSG_6892",
  "221.597,152.441,176.523,2.403,1.3893,0.884,11.4648": "EPSG_4690",
  "218.769,150.75,176.75,3.5231,2.0037,1.288,10.9817": "EPSG_4691 IGNF_MOOREA87 IGNF_MOOREA87G IGNF_MOOREA87GEO",
  "72.51,345.411,79.241,-1.5862,-0.8826,-0.5495,1.3653": "EPSG_4629",
  "165.804,216.213,180.26,-0.6251,-0.4515,-0.0721,7.4111": "EPSG_4630",
  "217.109,86.452,23.711,0.0183,-0.0003,0.007,-0.0093": "EPSG_4692",
  "0,0,0,-0.008393,0.000749,-0.010276,0": "EPSG_9333 EPSG_9331 EPSG_9332",
  "601.705,84.263,485.227,4.7354,1.3145,5.393,-2.3887": "EPSG_4312 EPSG_9266 EPSG_9267",
  "-96.062,-82.428,-121.753,4.801,0.345,-1.376,1.496": "EPSG_4123",
  "-124.45,183.74,44.64,-0.4384,0.5446,-0.9706,-2.1365": "EPSG_4309",
  "-283.088,-70.693,117.445,-1.157,0.059,-0.652,-4.058": "ESRI_104106",
  "-275.7224,94.7824,340.8944,-8.001,-4.42,-11.821,1": "EPSG_4281",
  "0,0,4.5,0,0,0.554,0.2263": "EPSG_4322 EPSG_4720 EPSG_4984 EPSG_4985",
  "0,0,1.9,0,0,0.814,-0.38": "EPSG_4324 EPSG_4986 EPSG_4987",
  "43.822,-108.842,-119.585,1.455,-0.761,0.737,0.549": "EPSG_4284 ESRI_104135",
  "446.448,-125.157,542.06,0.15,0.247,0.842,-20.489": "EPSG_4277",
  "-282.1,-72.2,120,-1.529,0.145,-0.89,-4.46": "EPSG_4207 EPSG_4803",
  "347.175,1077.618,2623.677,33.9058,-70.6776,9.4013,186.0647": "EPSG_4688",
  "410.793,54.542,80.501,-2.5596,-2.3517,-0.6594,17.3218": "EPSG_4689",
  "278.3,93,474.5,7.889,0.05,-6.61,6.21": "EPSG_4273 EPSG_4817",
  "204.64,834.74,293.8": "EPSG_4240",
  "426.62,142.62,460.09,4.98,4.49,-12.42,-17.1": "ESRI_104131",
  "-104.1,-49.1,-9.9,0.971,-2.917,0.714,-11.68": "EPSG_4265 EPSG_4806",
  "-111.92,-87.85,114.5,1.875,0.202,0.219,0.032": "EPSG_4263",
  "-689.5937,623.84046,-65.93566,-0.02331,1.17094,-0.80054,5.88536": "EPSG_4298",
  "-253.4392,-148.452,386.5267,0.15605,0.43,-0.1013,-0.0424": "EPSG_4270",
  "-130,110,-13": "EPSG_4229",
  "-55.5,-348,-229.2": "EPSG_4220",
  "12.646,-155.176,-80.863": "EPSG_4214",
  "-345,3,223": "EPSG_4232",
  "-1.977,-13.06,-9.993,0.364,0.254,0.689,-1.037": "EPSG_4238",
  "-170,33,326": "EPSG_4168",
  "198,881,317": "EPSG_4131",
  "-0.9738,1.9453,0.5486,0.027551,0.010049,0.011359,0": "EPSG_4152 EPSG_4956 EPSG_4957",
  "-0.9102,2.0141,0.5602,0.029039,0.010065,0.010101,0": "EPSG_9075 EPSG_9072 EPSG_9073 EPSG_9074 EPSG_9070 EPSG_9071",
  "572.213,85.334,461.94,4.9732,1.529,5.2484,3.5378": "EPSG_5228 ESRI_104696 ESRI_104697 EPSG_5229",
  "485.021,169.465,483.839,7.786342,4.397554,4.102655,0": "EPSG_8351 ESRI_104648",
  "-127.62,-67.24,-47.04,-3.068,4.903,1.578,-1.06": "EPSG_4683 EPSG_4994 EPSG_4995",
  "1.16835,-1.42001,-2.24431,-0.00822,-0.05508,0.01818,0.23388": "EPSG_9294 EPSG_9292 EPSG_9293",
  "31.95,300.99,419.19": "EPSG_4212",
  "-44.183,-0.58,-38.489,2.3867,2.7072,-3.5196,-8.2703": "EPSG_4191",
  "52.684,-71.194,-13.975,-0.312,-0.1063,-0.3729,1.0191": "EPSG_4237",
  "-1.08,-0.27,-0.9,0,0,0.16,-0.12": "EPSG_4740 EPSG_4922 EPSG_4923",
  "419.3836,99.3335,591.3451,0.850389,1.817277,-7.862238,-0.99496": "EPSG_4124",
  "584.9636,107.7175,413.8067,1.1155,0.2824,-3.1384,7.9922": "EPSG_5681 EPSG_5828 EPSG_5830",
  "23.772,17.49,17.859,-0.3132,-1.85274,1.67299,-5.4262": "EPSG_4141",
  "-85.645,-273.077,-79.708,2.289,-1.421,2.532,3.194": "EPSG_4204",
  "226.702,-193.337,-35.371,-2.229,-4.391,9.238,0.9798": "EPSG_4319",
  "24.82,-131.21,-82.66,0,0,0.16,-0.12": "EPSG_4200",
  "-82.875,-57.097,-156.768,-2.158,1.524,-0.982,-0.359": "EPSG_4127",
  "674.374,15.056,405.346": "EPSG_4149 EPSG_4150 EPSG_4801",
  "-0.991,1.9072,0.5129,0.02579,0.00965,0.01166,0": "EPSG_4617 EPSG_4954 EPSG_4955",
  "-210.502,-66.902,-48.476,2.094,-15.067,-5.817,0.485": "EPSG_4663",
  "-211.939,137.626,58.3,-0.089,0.251,0.079,0.384": "EPSG_4664",
  "-105.854,165.589,-38.312,-0.003,-0.026,0.024,-0.048": "EPSG_4665",
  "631.392,-66.551,481.442,1.09,-4.445,-4.487,-4.43": "EPSG_4666 ESRI_104105 EPSG_4904",
  "-192.873,-39.382,-111.202,-0.00205,-0.0005,0.00335,0.0188": "EPSG_4756",
  "-179.483,-69.379,-27.584,-7.862,8.163,6.042,-13.925": "EPSG_4723",
  "8.853,-52.644,180.304,-0.393,-2.323,2.96,-24.081": "EPSG_4726",
  "-8.0,160.0,176.0": "EPSG_4267 OGC_CRS27",
  "-0.16959,0.35312,0.51846,0.03385,-0.16325,0.03446,0.03693": "EPSG_5365 EPSG_5363 EPSG_5364",
  "304.5,306.5,-318.1": "EPSG_4218 EPSG_4802",
  "-33.722,153.789,94.959,-8.581,-4.478,4.54,8.95": "EPSG_4242",
  "-292.295,248.758,429.447,4.9971,2.99,6.6906,1.0289": "EPSG_4216",
  "174.05,-25.49,112.57,0,0,0.554,0.2263": "EPSG_4673",
  "-124,-60,154": "EPSG_4202",
  "-117.763,-51.51,139.061,0.292,0.443,0.277,-0.191": "EPSG_4203",
  "595.48,121.69,515.35,4.115,-2.9383,0.853,-3.408": "EPSG_3819",
  "-93.799,-132.737,-219.073,-1.844,0.648,-6.37,-0.169": "EPSG_8694",
  "275.57,676.78,229.6": "EPSG_4145",
  "0.06155,-0.01087,-0.04019,0.039492,0.032722,0.032898,-0.009994": "EPSG_4283 EPSG_4938 EPSG_4939",
  "2.3287,-147.0425,-92.0802,-0.309248,0.324822,0.497299,5.689063": "EPSG_4317",
  "59.47,-5.04,187.44,0.47,-0.1,1.024,-4.5993": "EPSG_4272",
  "-307.7,265.3,-363.5": "EPSG_4248",
  "24,-121,-76": "EPSG_5561 EPSG_5558 EPSG_5560",
  "-0.293,766.95,87.713,0.195704,1.695068,3.473016,-0.039338": "EPSG_5233 ESRI_104693",
  "-86,-98,-119": "ESRI_104130 EPSG_4668",
  "682,-203,480": "ESRI_104102 EPSG_4805",
  "7,-10,-26": "ESRI_37207",
  "-100,-248,259": "EPSG_4675",
  "-89.121,-348.182,260.871": "ESRI_104109",
  "-185.583,-230.096,281.361": "ESRI_104112",
  "25.1,-275.6,222.6": "ESRI_104113",
  "0,12,6": "IGNF_WGS72G IGNF_WGS72 IGNF_WGS72GEO",
  "-168,-60,320": "IGNF_NTFG IGNF_NTF EPSG_4275 EPSG_4807 IGNF_NTFPGRAD IGNF_NTFP",
  "-127,-769,472": "IGNF_EFATE57G EPSG_4714 IGNF_EFATE57 IGNF_EFATE57GEO",
  "324.8,153.6,172.1": "IGNF_PGP50G IGNF_PGP50 IGNF_TERA50 IGNF_TERA50GEO IGNF_TERA50G",
  "94,-948,-1262": "IGNF_REUN47G IGNF_REUN47 IGNF_REUN47GEO IGNF_REUN49 IGNF_REUN49G EPSG_4626",
  "-186,230,110": "IGNF_CSG67G IGNF_CSG67 IGNF_CSG67GEO EPSG_4623",
  "-467,-16,-300": "IGNF_GUAD48G IGNF_GUAD48 IGNF_GUAD48GEO IGNF_GUADANN IGNF_GUADANNG",
  "162,117,154": "IGNF_TAHI51G IGNF_TAHI51 EPSG_4628",
  "65,342,77": "IGNF_TAHAAG IGNF_TAHAA IGNF_TAHAAGEO",
  "84,274,65": "IGNF_NUKU72G IGNF_NUKU72 IGNF_NUKU72GEO",
  "365,194,166": "IGNF_PETRELS72G IGNF_PETRELS72 EPSG_4636",
  "253,-133,-127": "IGNF_WALL78G IGNF_WALL78 IGNF_WALL78GEO",
  "-382,-59,-262": "IGNF_MAYO50G IGNF_MAYO50 IGNF_MAYO50GEO EPSG_4632",
  "-139,-967,436": "IGNF_TANNAG IGNF_TANNA",
  "-13,-348,292": "IGNF_IGN72G EPSG_4642 IGNF_IGN72 IGNF_IGN72GEO IGNF_OUVE72 IGNF_OUVE72G IGNF_OUVEA72 IGNF_OUVEA72G",
  "1118,23,66": "IGNF_ATIGG EPSG_4901 IGNF_ATI IGNF_ATIG",
  "150.57,158.33,118.32": "IGNF_FANGA84G IGNF_FANGA84",
  "202.13,174.6,-15.74": "IGNF_RUSAT84G IGNF_RUSAT84 IGNF_SAT84 IGNF_SAT84G",
  "126.74,300.1,-75.49": "IGNF_KAUE70G IGNF_KAUE70",
  "-10.8,-1.8,12.77": "IGNF_MOP90G IGNF_MOP90 IGNF_TETIA90 IGNF_TETIA90G",
  "338.08,212.58,-296.17": "IGNF_MHPF67G IGNF_MHPF67",
  "160.61,116.05,153.69": "IGNF_TAHI79G IGNF_TAHI79 IGNF_TAHI79GEO",
  "1.5,3.84,4.81": "IGNF_ANAA92G IGNF_ANAA92 IGNF_ANAA92GEO",
  "330.91,-13.92,58.56": "IGNF_MARQUI72G IGNF_MARQUI72",
  "143.6,197.82,74.05": "IGNF_APAT86G IGNF_APAT86 IGNF_TUAM86 IGNF_TUAM86G",
  "237.17,171.61,-77.84": "IGNF_TUBU69G IGNF_TUBU69",
  "11.363,424.148,373.13": "IGNF_STPM50G IGNF_STPM50 IGNF_STPM50GEO EPSG_4638",
  "-208.4058,-109.8777,-2.5764": "EPSG_4754 EPSG_4899 EPSG_4900",
  "372.87,149.23,585.29": "ESRI_104101",
  "0,-0.15,0.68": "EPSG_4693",
  "293.17,726.18,245.36": "EPSG_6207",
  "-133.63,-157.5,-158.62": "EPSG_4153",
  "-241.54,-163.64,396.06": "EPSG_4132",
  "-154.5,150.7,100.4": "EPSG_4221",
  "-80.7,-132.5,41.1": "EPSG_4266",
  "-70.9,-151.8,-41.4": "EPSG_4193",
  "-0.41,0.46,-0.35": "EPSG_5340 EPSG_5341 EPSG_5342",
  "-294.7,-200.1,525.5": "EPSG_4246",
  "-3.2,-5.7,2.8": "EPSG_4318",
  "-199.87,74.79,246.62": "EPSG_4121",
  "-260.1,5.5,432.2": "EPSG_4223 ESRI_37225 EPSG_4816",
  "-0.465,372.095,171.736": "EPSG_4158",
  "-128.16,-282.42,21.93": "EPSG_4285",
  "-404.78,685.68,45.47": "EPSG_4613 EPSG_4820",
  "195.671,332.517,274.607": "EPSG_4607",
  "-381.788,-57.501,-256.673": "EPSG_4475 EPSG_4472 EPSG_4473",
  "-157.84,308.54,-146.6": "EPSG_4208",
  "70.995,-335.916,262.898": "EPSG_4743",
  "-323.65,551.39,-491.22": "EPSG_4710",
  "-0.077,0.079,0.086": "EPSG_7881 EPSG_7879 EPSG_7880",
  "283.729,735.942,261.143": "EPSG_4682",
  "-156,-271,-189": "EPSG_4739",
  "-80.01,253.26,291.19": "EPSG_4679",
  "-56.263,16.136,-22.856": "EPSG_4750",
  "-10.18,-350.43,291.37": "EPSG_4644",
  "-103.746,-9.614,-255.95": "EPSG_4695",
  "-355,21,72": "EPSG_4292",
  "-61.702,284.488,472.052": "EPSG_4302",
  "-124.76,53,466.79": "EPSG_4143",
  "-153,153,307": "EPSG_4606",
  "-770.1,158.4,-498.2": "EPSG_4699",
  "-273.5,110.6,-357.9": "EPSG_4247",
  "8.88,184.86,106.69": "EPSG_4160",
  "-233.43,6.65,173.64": "EPSG_4161",
  "-9.5,122.9,138.2": "EPSG_9251",
  "-78.1,101.6,133.3": "EPSG_9253",
  "-198.383,-240.517,-107.909": "EPSG_4297 EPSG_4810",
  "-147,506,687": "EPSG_4301",
  "-59,-11,-52": "EPSG_4618",
  "44.585,-131.212,-39.544": "EPSG_4678 EPSG_4992 EPSG_4993",
  "-130,29,364": "EPSG_4250",
  "214,804,268": "EPSG_4144",
  "-17.51,-108.32,-62.39": "EPSG_4147",
  "-254.1,-5.36,-100.29": "EPSG_4259",
  "-76,-138,67": "EPSG_4164",
  "-378.873,676.002,-46.255": "EPSG_4211 EPSG_4813",
  "-422.651,-172.995,84.02": "EPSG_4182",
  "-143.87,243.37,-33.52": "EPSG_4224",
  "-205.57,168.77,-4.12": "EPSG_4225",
  "-67.35,3.88,-38.22": "EPSG_5527",
  "98,390,-22": "EPSG_4752",
  "-30,190,89": "EPSG_4310",
  "-192.26,65.72,132.08": "EPSG_9248",
  "124.5,-63.5,-281": "EPSG_4680",
  "-79.9,-158,-168.9": "EPSG_4701",
  "-146.21,112.63,4.05": "EPSG_4706",
  "-165,-11,206": "EPSG_4201",
  "-157,-2,-299": "EPSG_4210",
  "-104,167,-38": "EPSG_4183",
  "11,72,-101": "EPSG_4139",
  "-2,151,181": "EPSG_4717",
  "102,52,-38": "EPSG_4732",
  "-377,681,-50": "EPSG_4280",
  "-138,-105,-289": "EPSG_4209",
  "31,146,47": "EPSG_4261",
  "-73,46,-86": "EPSG_4658",
  "265.025,384.929,-194.046": "EPSG_4721",
  "-136,-108,-292": "EPSG_4222",
  "-255,-15,71": "EPSG_4601",
  "725,685,536": "EPSG_4602",
  "72,213.7,93": "EPSG_4603",
  "9,183,236": "EPSG_4605",
  "137,248,-430": "EPSG_4621",
  "-28,199,5": "EPSG_4657",
  "103.25,-100.4,-307.19": "EPSG_4316",
  "145,-187,103": "EPSG_4698",
  "-206.1,-174.7,-87.7": "EPSG_4192",
  "-265,120,-358": "EPSG_4311",
  "58,-283,-182": "EPSG_4135",
  "198,-226,-347": "ESRI_104138",
  "-11,851,5": "EPSG_4245",
  "-125,53,467": "EPSG_4142",
  "-106,-87,188": "EPSG_4213",
  "-133,-77,-51": "EPSG_4253",
  "-132,-110,-335": "EPSG_4129",
  "-77,-128,142": "EPSG_4713",
  "217,823,299": "EPSG_4239",
  "295,736,257": "EPSG_4146",
  "-83,37,124": "EPSG_4155",
  "-173,253,27": "EPSG_4165",
  "175,-38,113": "EPSG_4672",
  "-637,-549,-203": "EPSG_4236",
  "-90,40,88": "EPSG_4251",
  "-2,374,172": "EPSG_4271",
  "-88,4,101": "EPSG_4175",
  "298,-304,-375": "EPSG_4716",
  "-23,259,-9": "EPSG_4315",
  "-242.2,-144.9,370.3": "EPSG_4744",
  "-97,787,86": "EPSG_4244",
  "616,97,-251": "EPSG_4293",
  "260,12,-147": "EPSG_4736",
  "-235,-110,393": "EPSG_6883",
  "-63,176,185": "EPSG_6894",
  "-43,-163,45": "EPSG_4205",
  "41,-220,-134": "EPSG_4256",
  "639,405,60": "EPSG_4262",
  "174,359,365": "EPSG_4604",
  "-115,118,426": "EPSG_4169",
  "-106,-129,165": "EPSG_4620",
  "-203,141,53": "EPSG_4184",
  "-289,-124,60": "EPSG_4616",
  "-307,-92,127": "EPSG_9403 EPSG_4728",
  "-133,-321,50": "EPSG_4684",
  "-491,-22,435": "EPSG_4708",
  "114,-116,-333": "EPSG_4707",
  "145,75,-272": "EPSG_4709",
  "-205,107,53": "EPSG_4712",
  "124,-234,-25": "EPSG_4711",
  "230,-199,-752": "EPSG_4718 ESRI_37218",
  "211,147,111": "EPSG_4719",
  "208,-435,-229": "EPSG_4724",
  "189,-79,-202": "EPSG_4725",
  "647,1777,-1124": "EPSG_4735",
  "-794,119,-298": "EPSG_4722",
  "-632,438,-609": "EPSG_4734",
  "912,-58,1227": "EPSG_4727",
  "185,165,42": "EPSG_4729",
  "170,42,84": "EPSG_4730",
  "276,-57,149": "EPSG_4733",
  "-7,215,225": "ESRI_37240",
  "252,-209,-751": "ESRI_37221",
  "-123,-206,219": "ESRI_4305",
  "-73,-247,227": "ESRI_104139 EPSG_4304 EPSG_4811",
  "51,391,-36": "EPSG_4748",
  "-384,664,-48": "EPSG_4219",
  "-333,-222,114": "EPSG_4255",
  "-587.8,519.75,145.76": "EPSG_4257 EPSG_4804",
  "-963,510,-359": "EPSG_4646",
  "-24,-203,268": "EPSG_6881",
  "-183,-15,273": "EPSG_6882",
  "-104,-129,239": "EPSG_4715",
  "0,0,0": "IGNF_RGNCG EPSG_7683 IGNF_RGNC IGNF_RGNCGEO IGNF_RGNCGEODD EPSG_7681 EPSG_7682",
  "589,76,480": "EPSG_4818",
  "-189.6806,18.3463,-42.7695,-0.33746,-3.09264,2.53861,0.4598": "EPSG_9892 EPSG_9893 EPSG_4181",
  "-84,-97,-117": "IGNF_ED50 IGNF_ED50GEO IGNF_ED50G",
  "325,154,172": "EPSG_4637",
  "253,-132,-127": "EPSG_4639"
};
for (towgs84 in towgs84s) {
  keys = towgs84s[towgs84].split(" ");
  for (i2 = 0; i2 < keys.length; i2++) {
    datums[keys[i2]] = { towgs84 };
  }
}
var keys;
var i2;
var towgs84;
for (key in datums) {
  datum2 = datums[key];
  if (!datum2.datumName) {
    continue;
  }
  datums[datum2.datumName] = datum2;
}
var datum2;
var key;
var Datum_default = datums;

// node_modules/proj4/lib/datum.js
function datum(datumCode, datum_params, a2, b2, es, ep2, nadgrids) {
  var out = {};
  out.datum_type = PJD_NODATUM;
  if (datum_params) {
    out.datum_type = PJD_WGS84;
    out.datum_params = datum_params.map(parseFloat);
    if (out.datum_params[0] !== 0 || out.datum_params[1] !== 0 || out.datum_params[2] !== 0) {
      out.datum_type = PJD_3PARAM;
    }
    if (out.datum_params.length > 3) {
      if (out.datum_params[3] !== 0 || out.datum_params[4] !== 0 || out.datum_params[5] !== 0 || out.datum_params[6] !== 0) {
        out.datum_type = PJD_7PARAM;
        out.datum_params[3] *= SEC_TO_RAD;
        out.datum_params[4] *= SEC_TO_RAD;
        out.datum_params[5] *= SEC_TO_RAD;
        out.datum_params[6] = out.datum_params[6] / 1e6 + 1;
      }
    }
  }
  if (nadgrids) {
    out.datum_type = PJD_GRIDSHIFT;
    out.grids = nadgrids;
  }
  out.a = a2;
  out.b = b2;
  out.es = es;
  out.ep2 = ep2;
  return out;
}
var datum_default = datum;

// node_modules/proj4/lib/nadgrid.js
var loadedNadgrids = {};
function nadgrid(key, data, options) {
  if (data instanceof ArrayBuffer) {
    return readNTV2Grid(key, data, options);
  }
  return { ready: readGeotiffGrid(key, data) };
}
function readNTV2Grid(key, data, options) {
  var includeErrorFields = true;
  if (options !== void 0 && options.includeErrorFields === false) {
    includeErrorFields = false;
  }
  var view = new DataView(data);
  var isLittleEndian = detectLittleEndian(view);
  var header = readHeader(view, isLittleEndian);
  var subgrids = readSubgrids(view, header, isLittleEndian, includeErrorFields);
  var nadgrid2 = { header, subgrids };
  loadedNadgrids[key] = nadgrid2;
  return nadgrid2;
}
async function readGeotiffGrid(key, tiff) {
  var subgrids = [];
  var subGridCount = await tiff.getImageCount();
  for (var subgridIndex = subGridCount - 1; subgridIndex >= 0; subgridIndex--) {
    var image = await tiff.getImage(subgridIndex);
    var rasters = await image.readRasters();
    var data = rasters;
    var lim = [image.getWidth(), image.getHeight()];
    var imageBBoxRadians = image.getBoundingBox().map(degreesToRadians);
    var modelPixelScale = typeof image.fileDirectory.getValue === "function" ? image.fileDirectory.getValue("ModelPixelScale") : (
      /** @type {any} */
      image.fileDirectory.ModelPixelScale
    );
    var del = [modelPixelScale[0], modelPixelScale[1]].map(degreesToRadians);
    var maxX = imageBBoxRadians[0] + (lim[0] - 1) * del[0];
    var minY = imageBBoxRadians[3] - (lim[1] - 1) * del[1];
    var latitudeOffsetBand = data[0];
    var longitudeOffsetBand = data[1];
    var nodes = [];
    for (let i2 = lim[1] - 1; i2 >= 0; i2--) {
      for (let j = lim[0] - 1; j >= 0; j--) {
        var index = i2 * lim[0] + j;
        nodes.push([-secondsToRadians(longitudeOffsetBand[index]), secondsToRadians(latitudeOffsetBand[index])]);
      }
    }
    subgrids.push({
      del,
      lim,
      ll: [-maxX, minY],
      cvs: nodes
    });
  }
  var tifGrid = {
    header: {
      nSubgrids: subGridCount
    },
    subgrids
  };
  loadedNadgrids[key] = tifGrid;
  return tifGrid;
}
function getNadgrids(nadgrids) {
  if (nadgrids === void 0) {
    return null;
  }
  var grids = nadgrids.split(",");
  return grids.map(parseNadgridString);
}
function parseNadgridString(value) {
  if (value.length === 0) {
    return null;
  }
  var optional = value[0] === "@";
  if (optional) {
    value = value.slice(1);
  }
  if (value === "null") {
    return { name: "null", mandatory: !optional, grid: null, isNull: true };
  }
  return {
    name: value,
    mandatory: !optional,
    grid: loadedNadgrids[value] || null,
    isNull: false
  };
}
function degreesToRadians(degrees) {
  return degrees * Math.PI / 180;
}
function secondsToRadians(seconds) {
  return seconds / 3600 * Math.PI / 180;
}
function detectLittleEndian(view) {
  var nFields = view.getInt32(8, false);
  if (nFields === 11) {
    return false;
  }
  nFields = view.getInt32(8, true);
  if (nFields !== 11) {
    console.warn("Failed to detect nadgrid endian-ness, defaulting to little-endian");
  }
  return true;
}
function readHeader(view, isLittleEndian) {
  return {
    nFields: view.getInt32(8, isLittleEndian),
    nSubgridFields: view.getInt32(24, isLittleEndian),
    nSubgrids: view.getInt32(40, isLittleEndian),
    shiftType: decodeString(view, 56, 56 + 8).trim(),
    fromSemiMajorAxis: view.getFloat64(120, isLittleEndian),
    fromSemiMinorAxis: view.getFloat64(136, isLittleEndian),
    toSemiMajorAxis: view.getFloat64(152, isLittleEndian),
    toSemiMinorAxis: view.getFloat64(168, isLittleEndian)
  };
}
function decodeString(view, start2, end) {
  return String.fromCharCode.apply(null, new Uint8Array(view.buffer.slice(start2, end)));
}
function readSubgrids(view, header, isLittleEndian, includeErrorFields) {
  var gridOffset = 176;
  var grids = [];
  for (var i2 = 0; i2 < header.nSubgrids; i2++) {
    var subHeader = readGridHeader(view, gridOffset, isLittleEndian);
    var nodes = readGridNodes(view, gridOffset, subHeader, isLittleEndian, includeErrorFields);
    var lngColumnCount = Math.round(
      1 + (subHeader.upperLongitude - subHeader.lowerLongitude) / subHeader.longitudeInterval
    );
    var latColumnCount = Math.round(
      1 + (subHeader.upperLatitude - subHeader.lowerLatitude) / subHeader.latitudeInterval
    );
    grids.push({
      ll: [secondsToRadians(subHeader.lowerLongitude), secondsToRadians(subHeader.lowerLatitude)],
      del: [secondsToRadians(subHeader.longitudeInterval), secondsToRadians(subHeader.latitudeInterval)],
      lim: [lngColumnCount, latColumnCount],
      count: subHeader.gridNodeCount,
      cvs: mapNodes(nodes)
    });
    var rowSize = 16;
    if (includeErrorFields === false) {
      rowSize = 8;
    }
    gridOffset += 176 + subHeader.gridNodeCount * rowSize;
  }
  return grids;
}
function mapNodes(nodes) {
  return nodes.map(function(r2) {
    return [secondsToRadians(r2.longitudeShift), secondsToRadians(r2.latitudeShift)];
  });
}
function readGridHeader(view, offset, isLittleEndian) {
  return {
    name: decodeString(view, offset + 8, offset + 16).trim(),
    parent: decodeString(view, offset + 24, offset + 24 + 8).trim(),
    lowerLatitude: view.getFloat64(offset + 72, isLittleEndian),
    upperLatitude: view.getFloat64(offset + 88, isLittleEndian),
    lowerLongitude: view.getFloat64(offset + 104, isLittleEndian),
    upperLongitude: view.getFloat64(offset + 120, isLittleEndian),
    latitudeInterval: view.getFloat64(offset + 136, isLittleEndian),
    longitudeInterval: view.getFloat64(offset + 152, isLittleEndian),
    gridNodeCount: view.getInt32(offset + 168, isLittleEndian)
  };
}
function readGridNodes(view, offset, gridHeader, isLittleEndian, includeErrorFields) {
  var nodesOffset = offset + 176;
  var gridRecordLength = 16;
  if (includeErrorFields === false) {
    gridRecordLength = 8;
  }
  var gridShiftRecords = [];
  for (var i2 = 0; i2 < gridHeader.gridNodeCount; i2++) {
    var record = {
      latitudeShift: view.getFloat32(nodesOffset + i2 * gridRecordLength, isLittleEndian),
      longitudeShift: view.getFloat32(nodesOffset + i2 * gridRecordLength + 4, isLittleEndian)
    };
    if (includeErrorFields !== false) {
      record.latitudeAccuracy = view.getFloat32(nodesOffset + i2 * gridRecordLength + 8, isLittleEndian);
      record.longitudeAccuracy = view.getFloat32(nodesOffset + i2 * gridRecordLength + 12, isLittleEndian);
    }
    gridShiftRecords.push(record);
  }
  return gridShiftRecords;
}

// node_modules/proj4/lib/Proj.js
function Projection(srsCode, callback) {
  if (!(this instanceof Projection)) {
    return new Projection(srsCode);
  }
  this.forward = null;
  this.inverse = null;
  this.init = null;
  this.name;
  this.axis;
  this.names = null;
  this.title;
  callback = callback || function(error) {
    if (error) {
      throw error;
    }
  };
  var json = parseCode_default(srsCode);
  if (typeof json !== "object") {
    callback("Could not parse to valid json: " + srsCode);
    return;
  }
  var ourProj = Projection.projections.get(json.projName);
  if (!ourProj) {
    callback("Could not get projection name from: " + srsCode);
    return;
  }
  if (json.datumCode && json.datumCode !== "none") {
    var datumDef = match(Datum_default, json.datumCode);
    if (datumDef) {
      json.datum_params = json.datum_params || (datumDef.towgs84 ? datumDef.towgs84.split(",") : null);
      json.ellps = datumDef.ellipse;
      json.datumName = datumDef.datumName ? datumDef.datumName : json.datumCode;
    }
  }
  json.axis = json.axis || "enu";
  json.ellps = json.ellps || "wgs84";
  json.lat1 = json.lat1 || json.lat0;
  json.x0 = json.x0 || 0;
  json.y0 = json.y0 || 0;
  json.lat0 = json.lat0 || 0;
  json.long0 = json.long0 || 0;
  var sphere_ = sphere(json.a, json.b, json.rf, json.ellps, json.sphere);
  var ecc = eccentricity(sphere_.a, sphere_.b, sphere_.rf, json.R_A);
  var datumEcc = json.R_A ? eccentricity(sphere_.a, sphere_.b, sphere_.rf) : ecc;
  var nadgrids = getNadgrids(json.nadgrids);
  var datumObj = json.datum || datum_default(
    json.datumCode,
    json.datum_params,
    sphere_.a,
    sphere_.b,
    datumEcc.es,
    datumEcc.ep2,
    nadgrids
  );
  extend_default(this, json);
  extend_default(this, ourProj);
  this.a = sphere_.a;
  this.b = sphere_.b;
  this.rf = sphere_.rf;
  this.sphere = sphere_.sphere;
  if (json.R_A) {
    this.a = this.b = ecc.a;
    this.sphere = true;
  }
  this.es = ecc.es;
  this.e = ecc.e;
  this.ep2 = ecc.ep2;
  this.datum = datumObj;
  if ("init" in this && typeof this.init === "function") {
    this.init();
  }
  if (!this.k0) {
    this.k0 = 1;
  }
  callback(null, this);
}
Projection.projections = projections_default;
Projection.projections.start();
var Proj_default = Projection;

// node_modules/proj4/lib/datumUtils.js
function compareDatums(source2, dest) {
  if (source2.datum_type !== dest.datum_type) {
    return false;
  } else if (source2.a !== dest.a || Math.abs(source2.es - dest.es) > 5e-11) {
    return false;
  } else if (source2.datum_type === PJD_3PARAM) {
    return source2.datum_params[0] === dest.datum_params[0] && source2.datum_params[1] === dest.datum_params[1] && source2.datum_params[2] === dest.datum_params[2];
  } else if (source2.datum_type === PJD_7PARAM) {
    return source2.datum_params[0] === dest.datum_params[0] && source2.datum_params[1] === dest.datum_params[1] && source2.datum_params[2] === dest.datum_params[2] && source2.datum_params[3] === dest.datum_params[3] && source2.datum_params[4] === dest.datum_params[4] && source2.datum_params[5] === dest.datum_params[5] && source2.datum_params[6] === dest.datum_params[6];
  } else {
    return true;
  }
}
function geodeticToGeocentric(p2, es, a2) {
  var Longitude = p2.x;
  var Latitude = p2.y;
  var Height = p2.z ? p2.z : 0;
  var Rn;
  var Sin_Lat;
  var Sin2_Lat;
  var Cos_Lat;
  if (Latitude < -HALF_PI && Latitude > -1.001 * HALF_PI) {
    Latitude = -HALF_PI;
  } else if (Latitude > HALF_PI && Latitude < 1.001 * HALF_PI) {
    Latitude = HALF_PI;
  } else if (Latitude < -HALF_PI) {
    return { x: -Infinity, y: -Infinity, z: p2.z };
  } else if (Latitude > HALF_PI) {
    return { x: Infinity, y: Infinity, z: p2.z };
  }
  if (Longitude > Math.PI) {
    Longitude -= 2 * Math.PI;
  }
  Sin_Lat = Math.sin(Latitude);
  Cos_Lat = Math.cos(Latitude);
  Sin2_Lat = Sin_Lat * Sin_Lat;
  Rn = a2 / Math.sqrt(1 - es * Sin2_Lat);
  return {
    x: (Rn + Height) * Cos_Lat * Math.cos(Longitude),
    y: (Rn + Height) * Cos_Lat * Math.sin(Longitude),
    z: (Rn * (1 - es) + Height) * Sin_Lat
  };
}
function geocentricToGeodetic(p2, es, a2, b2) {
  var genau = 1e-12;
  var genau2 = genau * genau;
  var maxiter = 30;
  var P2;
  var RR;
  var CT;
  var ST;
  var RX;
  var RK;
  var RN;
  var CPHI0;
  var SPHI0;
  var CPHI;
  var SPHI;
  var SDPHI;
  var iter;
  var X = p2.x;
  var Y = p2.y;
  var Z2 = p2.z ? p2.z : 0;
  var Longitude;
  var Latitude;
  var Height;
  P2 = Math.sqrt(X * X + Y * Y);
  RR = Math.sqrt(X * X + Y * Y + Z2 * Z2);
  if (P2 / a2 < genau) {
    Longitude = 0;
    if (RR / a2 < genau) {
      Latitude = HALF_PI;
      Height = -b2;
      return {
        x: Longitude,
        y: Latitude,
        z: Height
      };
    }
  } else {
    Longitude = Math.atan2(Y, X);
  }
  CT = Z2 / RR;
  ST = P2 / RR;
  RX = 1 / Math.sqrt(1 - es * (2 - es) * ST * ST);
  CPHI0 = ST * (1 - es) * RX;
  SPHI0 = CT * RX;
  iter = 0;
  do {
    iter++;
    RN = a2 / Math.sqrt(1 - es * SPHI0 * SPHI0);
    Height = P2 * CPHI0 + Z2 * SPHI0 - RN * (1 - es * SPHI0 * SPHI0);
    RK = es * RN / (RN + Height);
    RX = 1 / Math.sqrt(1 - RK * (2 - RK) * ST * ST);
    CPHI = ST * (1 - RK) * RX;
    SPHI = CT * RX;
    SDPHI = SPHI * CPHI0 - CPHI * SPHI0;
    CPHI0 = CPHI;
    SPHI0 = SPHI;
  } while (SDPHI * SDPHI > genau2 && iter < maxiter);
  Latitude = Math.atan(SPHI / Math.abs(CPHI));
  return {
    x: Longitude,
    y: Latitude,
    z: Height
  };
}
function geocentricToWgs84(p2, datum_type, datum_params) {
  if (datum_type === PJD_3PARAM) {
    return {
      x: p2.x + datum_params[0],
      y: p2.y + datum_params[1],
      z: p2.z + datum_params[2]
    };
  } else if (datum_type === PJD_7PARAM) {
    var Dx_BF = datum_params[0];
    var Dy_BF = datum_params[1];
    var Dz_BF = datum_params[2];
    var Rx_BF = datum_params[3];
    var Ry_BF = datum_params[4];
    var Rz_BF = datum_params[5];
    var M_BF = datum_params[6];
    return {
      x: M_BF * (p2.x - Rz_BF * p2.y + Ry_BF * p2.z) + Dx_BF,
      y: M_BF * (Rz_BF * p2.x + p2.y - Rx_BF * p2.z) + Dy_BF,
      z: M_BF * (-Ry_BF * p2.x + Rx_BF * p2.y + p2.z) + Dz_BF
    };
  }
}
function geocentricFromWgs84(p2, datum_type, datum_params) {
  if (datum_type === PJD_3PARAM) {
    return {
      x: p2.x - datum_params[0],
      y: p2.y - datum_params[1],
      z: p2.z - datum_params[2]
    };
  } else if (datum_type === PJD_7PARAM) {
    var Dx_BF = datum_params[0];
    var Dy_BF = datum_params[1];
    var Dz_BF = datum_params[2];
    var Rx_BF = datum_params[3];
    var Ry_BF = datum_params[4];
    var Rz_BF = datum_params[5];
    var M_BF = datum_params[6];
    var x_tmp = (p2.x - Dx_BF) / M_BF;
    var y_tmp = (p2.y - Dy_BF) / M_BF;
    var z_tmp = (p2.z - Dz_BF) / M_BF;
    return {
      x: x_tmp + Rz_BF * y_tmp - Ry_BF * z_tmp,
      y: -Rz_BF * x_tmp + y_tmp + Rx_BF * z_tmp,
      z: Ry_BF * x_tmp - Rx_BF * y_tmp + z_tmp
    };
  }
}

// node_modules/proj4/lib/datum_transform.js
function checkParams(type) {
  return type === PJD_3PARAM || type === PJD_7PARAM;
}
function datum_transform_default(source2, dest, point) {
  if (compareDatums(source2, dest)) {
    return point;
  }
  if (source2.datum_type === PJD_NODATUM || dest.datum_type === PJD_NODATUM) {
    return point;
  }
  var source_a = source2.a;
  var source_es = source2.es;
  if (source2.datum_type === PJD_GRIDSHIFT) {
    var gridShiftCode = applyGridShift(source2, false, point);
    if (gridShiftCode !== 0) {
      return void 0;
    }
    source_a = SRS_WGS84_SEMIMAJOR;
    source_es = SRS_WGS84_ESQUARED;
  }
  var dest_a = dest.a;
  var dest_b = dest.b;
  var dest_es = dest.es;
  if (dest.datum_type === PJD_GRIDSHIFT) {
    dest_a = SRS_WGS84_SEMIMAJOR;
    dest_b = SRS_WGS84_SEMIMINOR;
    dest_es = SRS_WGS84_ESQUARED;
  }
  if (source_es === dest_es && source_a === dest_a && !checkParams(source2.datum_type) && !checkParams(dest.datum_type)) {
    return point;
  }
  point = geodeticToGeocentric(point, source_es, source_a);
  if (checkParams(source2.datum_type)) {
    point = geocentricToWgs84(point, source2.datum_type, source2.datum_params);
  }
  if (checkParams(dest.datum_type)) {
    point = geocentricFromWgs84(point, dest.datum_type, dest.datum_params);
  }
  point = geocentricToGeodetic(point, dest_es, dest_a, dest_b);
  if (dest.datum_type === PJD_GRIDSHIFT) {
    var destGridShiftResult = applyGridShift(dest, true, point);
    if (destGridShiftResult !== 0) {
      return void 0;
    }
  }
  return point;
}
function applyGridShift(source2, inverse37, point) {
  if (source2.grids === null || source2.grids.length === 0) {
    console.log("Grid shift grids not found");
    return -1;
  }
  var input = { x: -point.x, y: point.y };
  var output = { x: Number.NaN, y: Number.NaN };
  var attemptedGrids = [];
  outer:
    for (var i2 = 0; i2 < source2.grids.length; i2++) {
      var grid = source2.grids[i2];
      attemptedGrids.push(grid.name);
      if (grid.isNull) {
        output = input;
        break;
      }
      if (grid.grid === null) {
        if (grid.mandatory) {
          console.log("Unable to find mandatory grid '" + grid.name + "'");
          return -1;
        }
        continue;
      }
      var subgrids = grid.grid.subgrids;
      for (var j = 0, jj = subgrids.length; j < jj; j++) {
        var subgrid = subgrids[j];
        var epsilon = (Math.abs(subgrid.del[1]) + Math.abs(subgrid.del[0])) / 1e4;
        var minX = subgrid.ll[0] - epsilon;
        var minY = subgrid.ll[1] - epsilon;
        var maxX = subgrid.ll[0] + (subgrid.lim[0] - 1) * subgrid.del[0] + epsilon;
        var maxY = subgrid.ll[1] + (subgrid.lim[1] - 1) * subgrid.del[1] + epsilon;
        if (minY > input.y || minX > input.x || maxY < input.y || maxX < input.x) {
          continue;
        }
        output = applySubgridShift(input, inverse37, subgrid);
        if (!isNaN(output.x)) {
          break outer;
        }
      }
    }
  if (isNaN(output.x)) {
    console.log("Failed to find a grid shift table for location '" + -input.x * R2D + " " + input.y * R2D + " tried: '" + attemptedGrids + "'");
    return -1;
  }
  point.x = -output.x;
  point.y = output.y;
  return 0;
}
function applySubgridShift(pin, inverse37, ct) {
  var val = { x: Number.NaN, y: Number.NaN };
  if (isNaN(pin.x)) {
    return val;
  }
  var tb = { x: pin.x, y: pin.y };
  tb.x -= ct.ll[0];
  tb.y -= ct.ll[1];
  tb.x = adjust_lon_default(tb.x - Math.PI) + Math.PI;
  var t2 = nadInterpolate(tb, ct);
  if (inverse37) {
    if (isNaN(t2.x)) {
      return val;
    }
    t2.x = tb.x - t2.x;
    t2.y = tb.y - t2.y;
    var i2 = 9, tol = 1e-12;
    var dif, del;
    do {
      del = nadInterpolate(t2, ct);
      if (isNaN(del.x)) {
        console.log("Inverse grid shift iteration failed, presumably at grid edge.  Using first approximation.");
        break;
      }
      dif = { x: tb.x - (del.x + t2.x), y: tb.y - (del.y + t2.y) };
      t2.x += dif.x;
      t2.y += dif.y;
    } while (i2-- && Math.abs(dif.x) > tol && Math.abs(dif.y) > tol);
    if (i2 < 0) {
      console.log("Inverse grid shift iterator failed to converge.");
      return val;
    }
    val.x = adjust_lon_default(t2.x + ct.ll[0]);
    val.y = t2.y + ct.ll[1];
  } else {
    if (!isNaN(t2.x)) {
      val.x = pin.x + t2.x;
      val.y = pin.y + t2.y;
    }
  }
  return val;
}
function nadInterpolate(pin, ct) {
  var t2 = { x: pin.x / ct.del[0], y: pin.y / ct.del[1] };
  var indx = { x: Math.floor(t2.x), y: Math.floor(t2.y) };
  var frct = { x: t2.x - 1 * indx.x, y: t2.y - 1 * indx.y };
  var val = { x: Number.NaN, y: Number.NaN };
  var inx;
  if (indx.x < 0 || indx.x >= ct.lim[0]) {
    return val;
  }
  if (indx.y < 0 || indx.y >= ct.lim[1]) {
    return val;
  }
  inx = indx.y * ct.lim[0] + indx.x;
  var f00 = { x: ct.cvs[inx][0], y: ct.cvs[inx][1] };
  inx++;
  var f10 = { x: ct.cvs[inx][0], y: ct.cvs[inx][1] };
  inx += ct.lim[0];
  var f11 = { x: ct.cvs[inx][0], y: ct.cvs[inx][1] };
  inx--;
  var f01 = { x: ct.cvs[inx][0], y: ct.cvs[inx][1] };
  var m11 = frct.x * frct.y, m10 = frct.x * (1 - frct.y), m00 = (1 - frct.x) * (1 - frct.y), m01 = (1 - frct.x) * frct.y;
  val.x = m00 * f00.x + m10 * f10.x + m01 * f01.x + m11 * f11.x;
  val.y = m00 * f00.y + m10 * f10.y + m01 * f01.y + m11 * f11.y;
  return val;
}

// node_modules/proj4/lib/adjust_axis.js
var order = ["x", "y", "z"];
function adjustAxisToEnu(crs, point) {
  const out = {};
  for (let i2 = 0, ii = crs.axis.length; i2 < ii; i2++) {
    if (i2 === 2 && point.z === void 0) {
      continue;
    }
    let v = point[order[i2]];
    switch (crs.axis[i2]) {
      case "e":
        out.x = v;
        break;
      case "w":
        out.x = -v;
        break;
      case "n":
        out.y = v;
        break;
      case "s":
        out.y = -v;
        break;
      case "u":
        out.z = v;
        break;
      case "d":
        out.z = -v;
        break;
      default:
        return null;
    }
  }
  return out;
}
function adjustAxisFromEnu(crs, point) {
  const out = (
    /** @type {import("./core").InterfaceCoordinates} */
    {}
  );
  for (let i2 = 0, ii = crs.axis.length; i2 < ii; i2++) {
    if (i2 === 2 && point.z === void 0) {
      continue;
    }
    switch (crs.axis[i2]) {
      case "e":
        out[order[i2]] = point.x;
        break;
      case "w":
        out[order[i2]] = -point.x;
        break;
      case "n":
        out[order[i2]] = point.y;
        break;
      case "s":
        out[order[i2]] = -point.y;
        break;
      case "u":
        out[order[i2]] = point.z;
        break;
      case "d":
        out[order[i2]] = -point.z;
        break;
      default:
        return null;
    }
  }
  return out;
}

// node_modules/proj4/lib/common/toPoint.js
function toPoint_default(array) {
  var out = {
    x: array[0],
    y: array[1]
  };
  if (array.length > 2) {
    out.z = array[2];
  }
  if (array.length > 3) {
    out.m = array[3];
  }
  return out;
}

// node_modules/proj4/lib/checkSanity.js
function checkSanity_default(point) {
  checkCoord(point.x);
  checkCoord(point.y);
}
function checkCoord(num) {
  if (typeof Number.isFinite === "function") {
    if (Number.isFinite(num)) {
      return;
    }
    throw new TypeError("coordinates must be finite numbers");
  }
  if (typeof num !== "number" || num !== num || !isFinite(num)) {
    throw new TypeError("coordinates must be finite numbers");
  }
}

// node_modules/proj4/lib/transform.js
function checkNotWGS(source2, dest) {
  return (source2.datum.datum_type === PJD_3PARAM || source2.datum.datum_type === PJD_7PARAM || source2.datum.datum_type === PJD_GRIDSHIFT) && dest.datumCode !== "WGS84" || (dest.datum.datum_type === PJD_3PARAM || dest.datum.datum_type === PJD_7PARAM || dest.datum.datum_type === PJD_GRIDSHIFT) && source2.datumCode !== "WGS84";
}
var wgs84Def;
var wgs84Proj;
function transformInternal(source2, dest, point, enforceAxis) {
  var hasZ = point.z !== void 0;
  checkSanity_default(point);
  if (source2.datum && dest.datum && checkNotWGS(source2, dest)) {
    if (!wgs84Proj || wgs84Def !== defs_default("WGS84")) {
      wgs84Proj = new Proj_default("WGS84");
      wgs84Def = defs_default("WGS84");
    }
    point = transformInternal(source2, wgs84Proj, point, enforceAxis);
    source2 = wgs84Proj;
  }
  if (enforceAxis && source2.axis !== "enu") {
    point = adjustAxisToEnu(source2, point);
  }
  if (source2.projName === "longlat") {
    point = {
      x: point.x * D2R,
      y: point.y * D2R,
      z: point.z || 0
    };
  } else {
    if (source2.to_meter) {
      point = {
        x: point.x * source2.to_meter,
        y: point.y * source2.to_meter,
        z: point.z || 0
      };
    }
    point = source2.inverse(point);
    if (!point) {
      return;
    }
  }
  if (source2.from_greenwich) {
    point.x += source2.from_greenwich;
  }
  point = datum_transform_default(source2.datum, dest.datum, point);
  if (!point) {
    return;
  }
  point = /** @type {import('./core').InterfaceCoordinates} */
  point;
  if (dest.from_greenwich) {
    point = {
      x: point.x - dest.from_greenwich,
      y: point.y,
      z: point.z || 0
    };
  }
  if (dest.projName === "longlat") {
    if (dest.long_wrap !== void 0) {
      point.x = dest.long_wrap + adjust_lon_default(point.x - dest.long_wrap);
    }
    point = {
      x: point.x * R2D,
      y: point.y * R2D,
      z: point.z || 0
    };
  } else {
    point = dest.forward(point);
    if (dest.to_meter) {
      point = {
        x: point.x / dest.to_meter,
        y: point.y / dest.to_meter,
        z: point.z || 0
      };
    }
  }
  if (enforceAxis && dest.axis !== "enu") {
    return adjustAxisFromEnu(dest, point);
  }
  if (point && !hasZ && dest.projName !== "geocent") {
    point = point.m === void 0 ? { x: point.x, y: point.y } : { x: point.x, y: point.y, m: point.m };
  }
  return point;
}
function transform(source2, dest, point, enforceAxis) {
  var pt;
  if (Array.isArray(point)) {
    pt = toPoint_default(point);
  } else {
    pt = { x: point.x, y: point.y, z: point.z, m: point.m };
  }
  return transformInternal(source2, dest, pt, enforceAxis);
}

// node_modules/proj4/lib/core.js
var wgs84 = Proj_default("WGS84");
function transformer(from, to, coords, enforceAxis) {
  var out, geocent, keys;
  if (Array.isArray(coords)) {
    out = transformInternal(from, to, toPoint_default(coords), enforceAxis) || { x: NaN, y: NaN };
    if (coords.length > 2) {
      geocent = typeof from.name !== "undefined" && from.name === "geocent" || typeof to.name !== "undefined" && to.name === "geocent";
      if (geocent) {
        if (typeof out.z === "number") {
          return (
            /** @type {T} */
            [out.x, out.y, out.z].concat(coords.slice(3))
          );
        }
        return (
          /** @type {T} */
          [out.x, out.y, coords[2]].concat(coords.slice(3))
        );
      }
      if (enforceAxis && typeof out.z === "number") {
        return (
          /** @type {T} */
          [out.x, out.y, out.z].concat(coords.slice(3))
        );
      }
      return (
        /** @type {T} */
        [out.x, out.y].concat(coords.slice(2))
      );
    }
    return (
      /** @type {T} */
      [out.x, out.y]
    );
  } else {
    out = transformInternal(from, to, { x: coords.x, y: coords.y, z: coords.z, m: coords.m }, enforceAxis) || { x: NaN, y: NaN };
    keys = Object.keys(coords);
    if (keys.length === 2) {
      return (
        /** @type {T} */
        out
      );
    }
    geocent = typeof from.name !== "undefined" && from.name === "geocent" || typeof to.name !== "undefined" && to.name === "geocent";
    keys.forEach(function(key) {
      if (key === "x" || key === "y") {
        return;
      }
      if (key === "z" && (geocent || enforceAxis)) {
        return;
      }
      out[key] = coords[key];
    });
    return (
      /** @type {T} */
      out
    );
  }
}
function checkProj(item) {
  if (item instanceof Proj_default) {
    return item;
  }
  if (typeof item === "object" && "oProj" in item) {
    return item.oProj;
  }
  return Proj_default(
    /** @type {string | PROJJSONDefinition} */
    item
  );
}
function proj4(fromProjOrToProj, toProjOrCoord, coord) {
  var fromProj;
  var toProj;
  var single = false;
  var obj;
  if (typeof toProjOrCoord === "undefined") {
    toProj = checkProj(fromProjOrToProj);
    fromProj = wgs84;
    single = true;
  } else if (typeof /** @type {?} */
  toProjOrCoord.x !== "undefined" || Array.isArray(toProjOrCoord)) {
    coord = /** @type {T} */
    /** @type {?} */
    toProjOrCoord;
    toProj = checkProj(fromProjOrToProj);
    fromProj = wgs84;
    single = true;
  }
  if (!fromProj) {
    fromProj = checkProj(fromProjOrToProj);
  }
  if (!toProj) {
    toProj = checkProj(
      /** @type {string | PROJJSONDefinition | proj } */
      toProjOrCoord
    );
  }
  if (coord) {
    return transformer(fromProj, toProj, coord);
  } else {
    obj = {
      /**
       * @template {TemplateCoordinates} T
       * @param {T} coords
       * @param {boolean=} enforceAxis
       * @returns {T}
       */
      forward: function(coords, enforceAxis) {
        return transformer(fromProj, toProj, coords, enforceAxis);
      },
      /**
       * @template {TemplateCoordinates} T
       * @param {T} coords
       * @param {boolean=} enforceAxis
       * @returns {T}
       */
      inverse: function(coords, enforceAxis) {
        return transformer(toProj, fromProj, coords, enforceAxis);
      }
    };
    if (single) {
      obj.oProj = toProj;
    }
    return obj;
  }
}
var core_default = proj4;

// node_modules/mgrs/mgrs.js
var NUM_100K_SETS = 6;
var SET_ORIGIN_COLUMN_LETTERS = "AJSAJS";
var SET_ORIGIN_ROW_LETTERS = "AFAFAF";
var A = 65;
var I = 73;
var O2 = 79;
var V = 86;
var Z = 90;
var mgrs_default = {
  forward: forward2,
  inverse: inverse2,
  toPoint
};
function forward2(ll, accuracy) {
  accuracy = accuracy || 5;
  return encode(LLtoUTM({
    lat: ll[1],
    lon: ll[0]
  }), accuracy);
}
function inverse2(mgrs) {
  var bbox = UTMtoLL(decode(mgrs.toUpperCase()));
  if (bbox.lat && bbox.lon) {
    return [bbox.lon, bbox.lat, bbox.lon, bbox.lat];
  }
  return [bbox.left, bbox.bottom, bbox.right, bbox.top];
}
function toPoint(mgrs) {
  var bbox = UTMtoLL(decode(mgrs.toUpperCase()));
  if (bbox.lat && bbox.lon) {
    return [bbox.lon, bbox.lat];
  }
  return [(bbox.left + bbox.right) / 2, (bbox.top + bbox.bottom) / 2];
}
function degToRad(deg) {
  return deg * (Math.PI / 180);
}
function radToDeg(rad) {
  return 180 * (rad / Math.PI);
}
function LLtoUTM(ll) {
  var Lat = ll.lat;
  var Long = ll.lon;
  var a2 = 6378137;
  var eccSquared = 669438e-8;
  var k0 = 0.9996;
  var LongOrigin;
  var eccPrimeSquared;
  var N, T, C11, A5, M2;
  var LatRad = degToRad(Lat);
  var LongRad = degToRad(Long);
  var LongOriginRad;
  var ZoneNumber;
  ZoneNumber = Math.floor((Long + 180) / 6) + 1;
  if (Long === 180) {
    ZoneNumber = 60;
  }
  if (Lat >= 56 && Lat < 64 && Long >= 3 && Long < 12) {
    ZoneNumber = 32;
  }
  if (Lat >= 72 && Lat < 84) {
    if (Long >= 0 && Long < 9) {
      ZoneNumber = 31;
    } else if (Long >= 9 && Long < 21) {
      ZoneNumber = 33;
    } else if (Long >= 21 && Long < 33) {
      ZoneNumber = 35;
    } else if (Long >= 33 && Long < 42) {
      ZoneNumber = 37;
    }
  }
  LongOrigin = (ZoneNumber - 1) * 6 - 180 + 3;
  LongOriginRad = degToRad(LongOrigin);
  eccPrimeSquared = eccSquared / (1 - eccSquared);
  N = a2 / Math.sqrt(1 - eccSquared * Math.sin(LatRad) * Math.sin(LatRad));
  T = Math.tan(LatRad) * Math.tan(LatRad);
  C11 = eccPrimeSquared * Math.cos(LatRad) * Math.cos(LatRad);
  A5 = Math.cos(LatRad) * (LongRad - LongOriginRad);
  M2 = a2 * ((1 - eccSquared / 4 - 3 * eccSquared * eccSquared / 64 - 5 * eccSquared * eccSquared * eccSquared / 256) * LatRad - (3 * eccSquared / 8 + 3 * eccSquared * eccSquared / 32 + 45 * eccSquared * eccSquared * eccSquared / 1024) * Math.sin(2 * LatRad) + (15 * eccSquared * eccSquared / 256 + 45 * eccSquared * eccSquared * eccSquared / 1024) * Math.sin(4 * LatRad) - 35 * eccSquared * eccSquared * eccSquared / 3072 * Math.sin(6 * LatRad));
  var UTMEasting = k0 * N * (A5 + (1 - T + C11) * A5 * A5 * A5 / 6 + (5 - 18 * T + T * T + 72 * C11 - 58 * eccPrimeSquared) * A5 * A5 * A5 * A5 * A5 / 120) + 5e5;
  var UTMNorthing = k0 * (M2 + N * Math.tan(LatRad) * (A5 * A5 / 2 + (5 - T + 9 * C11 + 4 * C11 * C11) * A5 * A5 * A5 * A5 / 24 + (61 - 58 * T + T * T + 600 * C11 - 330 * eccPrimeSquared) * A5 * A5 * A5 * A5 * A5 * A5 / 720));
  if (Lat < 0) {
    UTMNorthing += 1e7;
  }
  return {
    northing: Math.round(UTMNorthing),
    easting: Math.round(UTMEasting),
    zoneNumber: ZoneNumber,
    zoneLetter: getLetterDesignator(Lat)
  };
}
function UTMtoLL(utm) {
  var UTMNorthing = utm.northing;
  var UTMEasting = utm.easting;
  var zoneLetter = utm.zoneLetter;
  var zoneNumber = utm.zoneNumber;
  if (zoneNumber < 0 || zoneNumber > 60) {
    return null;
  }
  var k0 = 0.9996;
  var a2 = 6378137;
  var eccSquared = 669438e-8;
  var eccPrimeSquared;
  var e1 = (1 - Math.sqrt(1 - eccSquared)) / (1 + Math.sqrt(1 - eccSquared));
  var N1, T1, C13, R1, D, M2;
  var LongOrigin;
  var mu, phi1Rad;
  var x = UTMEasting - 5e5;
  var y2 = UTMNorthing;
  if (zoneLetter < "N") {
    y2 -= 1e7;
  }
  LongOrigin = (zoneNumber - 1) * 6 - 180 + 3;
  eccPrimeSquared = eccSquared / (1 - eccSquared);
  M2 = y2 / k0;
  mu = M2 / (a2 * (1 - eccSquared / 4 - 3 * eccSquared * eccSquared / 64 - 5 * eccSquared * eccSquared * eccSquared / 256));
  phi1Rad = mu + (3 * e1 / 2 - 27 * e1 * e1 * e1 / 32) * Math.sin(2 * mu) + (21 * e1 * e1 / 16 - 55 * e1 * e1 * e1 * e1 / 32) * Math.sin(4 * mu) + 151 * e1 * e1 * e1 / 96 * Math.sin(6 * mu);
  N1 = a2 / Math.sqrt(1 - eccSquared * Math.sin(phi1Rad) * Math.sin(phi1Rad));
  T1 = Math.tan(phi1Rad) * Math.tan(phi1Rad);
  C13 = eccPrimeSquared * Math.cos(phi1Rad) * Math.cos(phi1Rad);
  R1 = a2 * (1 - eccSquared) / Math.pow(1 - eccSquared * Math.sin(phi1Rad) * Math.sin(phi1Rad), 1.5);
  D = x / (N1 * k0);
  var lat = phi1Rad - N1 * Math.tan(phi1Rad) / R1 * (D * D / 2 - (5 + 3 * T1 + 10 * C13 - 4 * C13 * C13 - 9 * eccPrimeSquared) * D * D * D * D / 24 + (61 + 90 * T1 + 298 * C13 + 45 * T1 * T1 - 252 * eccPrimeSquared - 3 * C13 * C13) * D * D * D * D * D * D / 720);
  lat = radToDeg(lat);
  var lon = (D - (1 + 2 * T1 + C13) * D * D * D / 6 + (5 - 2 * C13 + 28 * T1 - 3 * C13 * C13 + 8 * eccPrimeSquared + 24 * T1 * T1) * D * D * D * D * D / 120) / Math.cos(phi1Rad);
  lon = LongOrigin + radToDeg(lon);
  var result;
  if (utm.accuracy) {
    var topRight = UTMtoLL({
      northing: utm.northing + utm.accuracy,
      easting: utm.easting + utm.accuracy,
      zoneLetter: utm.zoneLetter,
      zoneNumber: utm.zoneNumber
    });
    result = {
      top: topRight.lat,
      right: topRight.lon,
      bottom: lat,
      left: lon
    };
  } else {
    result = {
      lat,
      lon
    };
  }
  return result;
}
function getLetterDesignator(lat) {
  var LetterDesignator = "Z";
  if (84 >= lat && lat >= 72) {
    LetterDesignator = "X";
  } else if (72 > lat && lat >= 64) {
    LetterDesignator = "W";
  } else if (64 > lat && lat >= 56) {
    LetterDesignator = "V";
  } else if (56 > lat && lat >= 48) {
    LetterDesignator = "U";
  } else if (48 > lat && lat >= 40) {
    LetterDesignator = "T";
  } else if (40 > lat && lat >= 32) {
    LetterDesignator = "S";
  } else if (32 > lat && lat >= 24) {
    LetterDesignator = "R";
  } else if (24 > lat && lat >= 16) {
    LetterDesignator = "Q";
  } else if (16 > lat && lat >= 8) {
    LetterDesignator = "P";
  } else if (8 > lat && lat >= 0) {
    LetterDesignator = "N";
  } else if (0 > lat && lat >= -8) {
    LetterDesignator = "M";
  } else if (-8 > lat && lat >= -16) {
    LetterDesignator = "L";
  } else if (-16 > lat && lat >= -24) {
    LetterDesignator = "K";
  } else if (-24 > lat && lat >= -32) {
    LetterDesignator = "J";
  } else if (-32 > lat && lat >= -40) {
    LetterDesignator = "H";
  } else if (-40 > lat && lat >= -48) {
    LetterDesignator = "G";
  } else if (-48 > lat && lat >= -56) {
    LetterDesignator = "F";
  } else if (-56 > lat && lat >= -64) {
    LetterDesignator = "E";
  } else if (-64 > lat && lat >= -72) {
    LetterDesignator = "D";
  } else if (-72 > lat && lat >= -80) {
    LetterDesignator = "C";
  }
  return LetterDesignator;
}
function encode(utm, accuracy) {
  var seasting = "00000" + utm.easting, snorthing = "00000" + utm.northing;
  return utm.zoneNumber + utm.zoneLetter + get100kID(utm.easting, utm.northing, utm.zoneNumber) + seasting.substr(seasting.length - 5, accuracy) + snorthing.substr(snorthing.length - 5, accuracy);
}
function get100kID(easting, northing, zoneNumber) {
  var setParm = get100kSetForZone(zoneNumber);
  var setColumn = Math.floor(easting / 1e5);
  var setRow = Math.floor(northing / 1e5) % 20;
  return getLetter100kID(setColumn, setRow, setParm);
}
function get100kSetForZone(i2) {
  var setParm = i2 % NUM_100K_SETS;
  if (setParm === 0) {
    setParm = NUM_100K_SETS;
  }
  return setParm;
}
function getLetter100kID(column, row, parm) {
  var index = parm - 1;
  var colOrigin = SET_ORIGIN_COLUMN_LETTERS.charCodeAt(index);
  var rowOrigin = SET_ORIGIN_ROW_LETTERS.charCodeAt(index);
  var colInt = colOrigin + column - 1;
  var rowInt = rowOrigin + row;
  var rollover = false;
  if (colInt > Z) {
    colInt = colInt - Z + A - 1;
    rollover = true;
  }
  if (colInt === I || colOrigin < I && colInt > I || (colInt > I || colOrigin < I) && rollover) {
    colInt++;
  }
  if (colInt === O2 || colOrigin < O2 && colInt > O2 || (colInt > O2 || colOrigin < O2) && rollover) {
    colInt++;
    if (colInt === I) {
      colInt++;
    }
  }
  if (colInt > Z) {
    colInt = colInt - Z + A - 1;
  }
  if (rowInt > V) {
    rowInt = rowInt - V + A - 1;
    rollover = true;
  } else {
    rollover = false;
  }
  if (rowInt === I || rowOrigin < I && rowInt > I || (rowInt > I || rowOrigin < I) && rollover) {
    rowInt++;
  }
  if (rowInt === O2 || rowOrigin < O2 && rowInt > O2 || (rowInt > O2 || rowOrigin < O2) && rollover) {
    rowInt++;
    if (rowInt === I) {
      rowInt++;
    }
  }
  if (rowInt > V) {
    rowInt = rowInt - V + A - 1;
  }
  var twoLetter = String.fromCharCode(colInt) + String.fromCharCode(rowInt);
  return twoLetter;
}
function decode(mgrsString) {
  if (mgrsString && mgrsString.length === 0) {
    throw "MGRSPoint coverting from nothing";
  }
  var length = mgrsString.length;
  var hunK = null;
  var sb = "";
  var testChar;
  var i2 = 0;
  while (!/[A-Z]/.test(testChar = mgrsString.charAt(i2))) {
    if (i2 >= 2) {
      throw "MGRSPoint bad conversion from: " + mgrsString;
    }
    sb += testChar;
    i2++;
  }
  var zoneNumber = parseInt(sb, 10);
  if (i2 === 0 || i2 + 3 > length) {
    throw "MGRSPoint bad conversion from: " + mgrsString;
  }
  var zoneLetter = mgrsString.charAt(i2++);
  if (zoneLetter <= "A" || zoneLetter === "B" || zoneLetter === "Y" || zoneLetter >= "Z" || zoneLetter === "I" || zoneLetter === "O") {
    throw "MGRSPoint zone letter " + zoneLetter + " not handled: " + mgrsString;
  }
  hunK = mgrsString.substring(i2, i2 += 2);
  var set = get100kSetForZone(zoneNumber);
  var east100k = getEastingFromChar(hunK.charAt(0), set);
  var north100k = getNorthingFromChar(hunK.charAt(1), set);
  while (north100k < getMinNorthing(zoneLetter)) {
    north100k += 2e6;
  }
  var remainder = length - i2;
  if (remainder % 2 !== 0) {
    throw "MGRSPoint has to have an even number \nof digits after the zone letter and two 100km letters - front \nhalf for easting meters, second half for \nnorthing meters" + mgrsString;
  }
  var sep = remainder / 2;
  var sepEasting = 0;
  var sepNorthing = 0;
  var accuracyBonus, sepEastingString, sepNorthingString, easting, northing;
  if (sep > 0) {
    accuracyBonus = 1e5 / Math.pow(10, sep);
    sepEastingString = mgrsString.substring(i2, i2 + sep);
    sepEasting = parseFloat(sepEastingString) * accuracyBonus;
    sepNorthingString = mgrsString.substring(i2 + sep);
    sepNorthing = parseFloat(sepNorthingString) * accuracyBonus;
  }
  easting = sepEasting + east100k;
  northing = sepNorthing + north100k;
  return {
    easting,
    northing,
    zoneLetter,
    zoneNumber,
    accuracy: accuracyBonus
  };
}
function getEastingFromChar(e2, set) {
  var curCol = SET_ORIGIN_COLUMN_LETTERS.charCodeAt(set - 1);
  var eastingValue = 1e5;
  var rewindMarker = false;
  while (curCol !== e2.charCodeAt(0)) {
    curCol++;
    if (curCol === I) {
      curCol++;
    }
    if (curCol === O2) {
      curCol++;
    }
    if (curCol > Z) {
      if (rewindMarker) {
        throw "Bad character: " + e2;
      }
      curCol = A;
      rewindMarker = true;
    }
    eastingValue += 1e5;
  }
  return eastingValue;
}
function getNorthingFromChar(n2, set) {
  if (n2 > "V") {
    throw "MGRSPoint given invalid Northing " + n2;
  }
  var curRow = SET_ORIGIN_ROW_LETTERS.charCodeAt(set - 1);
  var northingValue = 0;
  var rewindMarker = false;
  while (curRow !== n2.charCodeAt(0)) {
    curRow++;
    if (curRow === I) {
      curRow++;
    }
    if (curRow === O2) {
      curRow++;
    }
    if (curRow > V) {
      if (rewindMarker) {
        throw "Bad character: " + n2;
      }
      curRow = A;
      rewindMarker = true;
    }
    northingValue += 1e5;
  }
  return northingValue;
}
function getMinNorthing(zoneLetter) {
  var northing;
  switch (zoneLetter) {
    case "C":
      northing = 11e5;
      break;
    case "D":
      northing = 2e6;
      break;
    case "E":
      northing = 28e5;
      break;
    case "F":
      northing = 37e5;
      break;
    case "G":
      northing = 46e5;
      break;
    case "H":
      northing = 55e5;
      break;
    case "J":
      northing = 64e5;
      break;
    case "K":
      northing = 73e5;
      break;
    case "L":
      northing = 82e5;
      break;
    case "M":
      northing = 91e5;
      break;
    case "N":
      northing = 0;
      break;
    case "P":
      northing = 8e5;
      break;
    case "Q":
      northing = 17e5;
      break;
    case "R":
      northing = 26e5;
      break;
    case "S":
      northing = 35e5;
      break;
    case "T":
      northing = 44e5;
      break;
    case "U":
      northing = 53e5;
      break;
    case "V":
      northing = 62e5;
      break;
    case "W":
      northing = 7e6;
      break;
    case "X":
      northing = 79e5;
      break;
    default:
      northing = -1;
  }
  if (northing >= 0) {
    return northing;
  } else {
    throw "Invalid zone letter: " + zoneLetter;
  }
}

// node_modules/proj4/lib/Point.js
function Point(x, y2, z) {
  if (!(this instanceof Point)) {
    return new Point(x, y2, z);
  }
  if (Array.isArray(x)) {
    this.x = x[0];
    this.y = x[1];
    this.z = x[2] || 0;
  } else if (typeof x === "object") {
    this.x = x.x;
    this.y = x.y;
    this.z = x.z || 0;
  } else if (typeof x === "string" && typeof y2 === "undefined") {
    var coords = x.split(",");
    this.x = parseFloat(coords[0]);
    this.y = parseFloat(coords[1]);
    this.z = parseFloat(coords[2]) || 0;
  } else {
    this.x = x;
    this.y = y2;
    this.z = z || 0;
  }
  console.warn("proj4.Point will be removed in version 3, use proj4.toPoint");
}
Point.fromMGRS = function(mgrsStr) {
  return new Point(toPoint(mgrsStr));
};
Point.prototype.toMGRS = function(accuracy) {
  return forward2([this.x, this.y], accuracy);
};
var Point_default = Point;

// node_modules/proj4/lib/common/pj_enfn.js
var C00 = 1;
var C02 = 0.25;
var C04 = 0.046875;
var C06 = 0.01953125;
var C08 = 0.01068115234375;
var C22 = 0.75;
var C44 = 0.46875;
var C46 = 0.013020833333333334;
var C48 = 0.007120768229166667;
var C66 = 0.3645833333333333;
var C68 = 0.005696614583333333;
var C88 = 0.3076171875;
function pj_enfn_default(es) {
  var en = [];
  en[0] = C00 - es * (C02 + es * (C04 + es * (C06 + es * C08)));
  en[1] = es * (C22 - es * (C04 + es * (C06 + es * C08)));
  var t2 = es * es;
  en[2] = t2 * (C44 - es * (C46 + es * C48));
  t2 *= es;
  en[3] = t2 * (C66 - es * C68);
  en[4] = t2 * es * C88;
  return en;
}

// node_modules/proj4/lib/common/pj_mlfn.js
function pj_mlfn_default(phi, sphi, cphi, en) {
  cphi *= sphi;
  sphi *= sphi;
  return en[0] * phi - cphi * (en[1] + sphi * (en[2] + sphi * (en[3] + sphi * en[4])));
}

// node_modules/proj4/lib/common/pj_inv_mlfn.js
var MAX_ITER = 20;
function pj_inv_mlfn_default(arg, es, en) {
  var k = 1 / (1 - es);
  var phi = arg;
  for (var i2 = MAX_ITER; i2; --i2) {
    var s2 = Math.sin(phi);
    var t2 = 1 - es * s2 * s2;
    t2 = (pj_mlfn_default(phi, s2, Math.cos(phi), en) - arg) * (t2 * Math.sqrt(t2)) * k;
    phi -= t2;
    if (Math.abs(t2) < EPSLN) {
      return phi;
    }
  }
  return phi;
}

// node_modules/proj4/lib/projections/tmerc_approx.js
function init3() {
  if (this.es) {
    this.en = pj_enfn_default(this.es);
    this.ml0 = pj_mlfn_default(this.lat0, Math.sin(this.lat0), Math.cos(this.lat0), this.en);
  }
}
function forward3(p2) {
  var lon = p2.x;
  var lat = p2.y;
  var delta_lon = adjust_lon_default(lon - this.long0, this.over);
  var con;
  var x, y2;
  var sin_phi = Math.sin(lat);
  var cos_phi = Math.cos(lat);
  if (!this.es) {
    var b2 = cos_phi * Math.sin(delta_lon);
    if (Math.abs(Math.abs(b2) - 1) < EPSLN) {
      return 93;
    } else {
      x = 0.5 * this.a * this.k0 * Math.log((1 + b2) / (1 - b2)) + this.x0;
      y2 = cos_phi * Math.cos(delta_lon) / Math.sqrt(1 - Math.pow(b2, 2));
      b2 = Math.abs(y2);
      if (b2 >= 1) {
        if (b2 - 1 > EPSLN) {
          return 93;
        } else {
          y2 = 0;
        }
      } else {
        y2 = Math.acos(y2);
      }
      if (lat < 0) {
        y2 = -y2;
      }
      y2 = this.a * this.k0 * (y2 - this.lat0) + this.y0;
    }
  } else {
    var al = cos_phi * delta_lon;
    var als = Math.pow(al, 2);
    var c2 = this.ep2 * Math.pow(cos_phi, 2);
    var cs = Math.pow(c2, 2);
    var tq = Math.abs(cos_phi) > EPSLN ? Math.tan(lat) : 0;
    var t2 = Math.pow(tq, 2);
    var ts = Math.pow(t2, 2);
    con = 1 - this.es * Math.pow(sin_phi, 2);
    al = al / Math.sqrt(con);
    var ml = pj_mlfn_default(lat, sin_phi, cos_phi, this.en);
    x = this.a * (this.k0 * al * (1 + als / 6 * (1 - t2 + c2 + als / 20 * (5 - 18 * t2 + ts + 14 * c2 - 58 * t2 * c2 + als / 42 * (61 + 179 * ts - ts * t2 - 479 * t2))))) + this.x0;
    y2 = this.a * (this.k0 * (ml - this.ml0 + sin_phi * delta_lon * al / 2 * (1 + als / 12 * (5 - t2 + 9 * c2 + 4 * cs + als / 30 * (61 + ts - 58 * t2 + 270 * c2 - 330 * t2 * c2 + als / 56 * (1385 + 543 * ts - ts * t2 - 3111 * t2)))))) + this.y0;
  }
  p2.x = x;
  p2.y = y2;
  return p2;
}
function inverse3(p2) {
  var con, phi;
  var lat, lon;
  var x = (p2.x - this.x0) * (1 / this.a);
  var y2 = (p2.y - this.y0) * (1 / this.a);
  if (!this.es) {
    var f2 = Math.exp(x / this.k0);
    var g2 = 0.5 * (f2 - 1 / f2);
    var temp = this.lat0 + y2 / this.k0;
    var h = Math.cos(temp);
    con = Math.sqrt((1 - Math.pow(h, 2)) / (1 + Math.pow(g2, 2)));
    lat = Math.asin(con);
    if (y2 < 0) {
      lat = -lat;
    }
    if (g2 === 0 && h === 0) {
      lon = 0;
    } else {
      lon = adjust_lon_default(Math.atan2(g2, h) + this.long0, this.over);
    }
  } else {
    con = this.ml0 + y2 / this.k0;
    phi = pj_inv_mlfn_default(con, this.es, this.en);
    if (Math.abs(phi) < HALF_PI) {
      var sin_phi = Math.sin(phi);
      var cos_phi = Math.cos(phi);
      var tan_phi = Math.abs(cos_phi) > EPSLN ? Math.tan(phi) : 0;
      var c2 = this.ep2 * Math.pow(cos_phi, 2);
      var cs = Math.pow(c2, 2);
      var t2 = Math.pow(tan_phi, 2);
      var ts = Math.pow(t2, 2);
      con = 1 - this.es * Math.pow(sin_phi, 2);
      var d2 = x * Math.sqrt(con) / this.k0;
      var ds = Math.pow(d2, 2);
      con = con * tan_phi;
      lat = phi - con * ds / (1 - this.es) * 0.5 * (1 - ds / 12 * (5 + 3 * t2 - 9 * c2 * t2 + c2 - 4 * cs - ds / 30 * (61 + 90 * t2 - 252 * c2 * t2 + 45 * ts + 46 * c2 - ds / 56 * (1385 + 3633 * t2 + 4095 * ts + 1574 * ts * t2))));
      lon = adjust_lon_default(this.long0 + d2 * (1 - ds / 6 * (1 + 2 * t2 + c2 - ds / 20 * (5 + 28 * t2 + 24 * ts + 8 * c2 * t2 + 6 * c2 - ds / 42 * (61 + 662 * t2 + 1320 * ts + 720 * ts * t2)))) / cos_phi, this.over);
    } else {
      lat = HALF_PI * sign_default(y2);
      lon = 0;
    }
  }
  p2.x = lon;
  p2.y = lat;
  return p2;
}
var names4 = ["Fast_Transverse_Mercator", "Fast Transverse Mercator"];
var tmerc_approx_default = {
  init: init3,
  forward: forward3,
  inverse: inverse3,
  names: names4
};

// node_modules/proj4/lib/common/sinh.js
function sinh_default(x) {
  var r2 = Math.exp(x);
  r2 = (r2 - 1 / r2) / 2;
  return r2;
}

// node_modules/proj4/lib/common/hypot.js
function hypot_default(x, y2) {
  x = Math.abs(x);
  y2 = Math.abs(y2);
  var a2 = Math.max(x, y2);
  var b2 = Math.min(x, y2) / (a2 ? a2 : 1);
  return a2 * Math.sqrt(1 + Math.pow(b2, 2));
}

// node_modules/proj4/lib/common/log1py.js
function log1py_default(x) {
  var y2 = 1 + x;
  var z = y2 - 1;
  return z === 0 ? x : x * Math.log(y2) / z;
}

// node_modules/proj4/lib/common/asinhy.js
function asinhy_default(x) {
  var y2 = Math.abs(x);
  y2 = log1py_default(y2 * (1 + y2 / (hypot_default(1, y2) + 1)));
  return x < 0 ? -y2 : y2;
}

// node_modules/proj4/lib/common/gatg.js
function gatg_default(pp, B, cos2B, sin2B) {
  var cos_2B = 2 * (cos2B === void 0 ? Math.cos(2 * B) : cos2B);
  var i2 = pp.length - 1;
  var h1 = pp[i2];
  var h2 = 0;
  var h;
  while (--i2 >= 0) {
    h = -h2 + cos_2B * h1 + pp[i2];
    h2 = h1;
    h1 = h;
  }
  return B + h * (sin2B === void 0 ? Math.sin(2 * B) : sin2B);
}

// node_modules/proj4/lib/common/clens.js
function clens_default(pp, arg_r) {
  var r2 = 2 * Math.cos(arg_r);
  var i2 = pp.length - 1;
  var hr1 = pp[i2];
  var hr2 = 0;
  var hr;
  while (--i2 >= 0) {
    hr = -hr2 + r2 * hr1 + pp[i2];
    hr2 = hr1;
    hr1 = hr;
  }
  return Math.sin(arg_r) * hr;
}

// node_modules/proj4/lib/common/cosh.js
function cosh_default(x) {
  var r2 = Math.exp(x);
  r2 = (r2 + 1 / r2) / 2;
  return r2;
}

// node_modules/proj4/lib/common/clens_cmplx.js
function clens_cmplx_default(pp, arg_r, arg_i) {
  var sin_arg_r = Math.sin(arg_r);
  var cos_arg_r = Math.cos(arg_r);
  var sinh_arg_i = sinh_default(arg_i);
  var cosh_arg_i = cosh_default(arg_i);
  var r2 = 2 * cos_arg_r * cosh_arg_i;
  var i2 = -2 * sin_arg_r * sinh_arg_i;
  var j = pp.length - 1;
  var hr = pp[j];
  var hi1 = 0;
  var hr1 = 0;
  var hi = 0;
  var hr2;
  var hi2;
  while (--j >= 0) {
    hr2 = hr1;
    hi2 = hi1;
    hr1 = hr;
    hi1 = hi;
    hr = -hr2 + r2 * hr1 - i2 * hi1 + pp[j];
    hi = -hi2 + i2 * hr1 + r2 * hi1;
  }
  r2 = sin_arg_r * cosh_arg_i;
  i2 = cos_arg_r * sinh_arg_i;
  return [r2 * hr - i2 * hi, r2 * hi + i2 * hr];
}

// node_modules/proj4/lib/projections/etmerc.js
function init4() {
  if (!this.approx && (isNaN(this.es) || this.es <= 0)) {
    throw new Error('Incorrect elliptical usage. Try using the +approx option in the proj string, or PROJECTION["Fast_Transverse_Mercator"] in the WKT.');
  }
  if (this.approx) {
    tmerc_approx_default.init.apply(this);
    this.forward = tmerc_approx_default.forward;
    this.inverse = tmerc_approx_default.inverse;
  }
  this.k0 = this.k0 !== void 0 ? this.k0 : 1;
  this.cgb = [];
  this.cbg = [];
  this.utg = [];
  this.gtu = [];
  var f2 = this.es / (1 + Math.sqrt(1 - this.es));
  var n2 = f2 / (2 - f2);
  var np = n2;
  this.cgb[0] = n2 * (2 + n2 * (-2 / 3 + n2 * (-2 + n2 * (116 / 45 + n2 * (26 / 45 + n2 * (-2854 / 675))))));
  this.cbg[0] = n2 * (-2 + n2 * (2 / 3 + n2 * (4 / 3 + n2 * (-82 / 45 + n2 * (32 / 45 + n2 * (4642 / 4725))))));
  np = np * n2;
  this.cgb[1] = np * (7 / 3 + n2 * (-8 / 5 + n2 * (-227 / 45 + n2 * (2704 / 315 + n2 * (2323 / 945)))));
  this.cbg[1] = np * (5 / 3 + n2 * (-16 / 15 + n2 * (-13 / 9 + n2 * (904 / 315 + n2 * (-1522 / 945)))));
  np = np * n2;
  this.cgb[2] = np * (56 / 15 + n2 * (-136 / 35 + n2 * (-1262 / 105 + n2 * (73814 / 2835))));
  this.cbg[2] = np * (-26 / 15 + n2 * (34 / 21 + n2 * (8 / 5 + n2 * (-12686 / 2835))));
  np = np * n2;
  this.cgb[3] = np * (4279 / 630 + n2 * (-332 / 35 + n2 * (-399572 / 14175)));
  this.cbg[3] = np * (1237 / 630 + n2 * (-12 / 5 + n2 * (-24832 / 14175)));
  np = np * n2;
  this.cgb[4] = np * (4174 / 315 + n2 * (-144838 / 6237));
  this.cbg[4] = np * (-734 / 315 + n2 * (109598 / 31185));
  np = np * n2;
  this.cgb[5] = np * (601676 / 22275);
  this.cbg[5] = np * (444337 / 155925);
  np = Math.pow(n2, 2);
  this.Qn = this.k0 / (1 + n2) * (1 + np * (1 / 4 + np * (1 / 64 + np / 256)));
  this.utg[0] = n2 * (-0.5 + n2 * (2 / 3 + n2 * (-37 / 96 + n2 * (1 / 360 + n2 * (81 / 512 + n2 * (-96199 / 604800))))));
  this.gtu[0] = n2 * (0.5 + n2 * (-2 / 3 + n2 * (5 / 16 + n2 * (41 / 180 + n2 * (-127 / 288 + n2 * (7891 / 37800))))));
  this.utg[1] = np * (-1 / 48 + n2 * (-1 / 15 + n2 * (437 / 1440 + n2 * (-46 / 105 + n2 * (1118711 / 3870720)))));
  this.gtu[1] = np * (13 / 48 + n2 * (-3 / 5 + n2 * (557 / 1440 + n2 * (281 / 630 + n2 * (-1983433 / 1935360)))));
  np = np * n2;
  this.utg[2] = np * (-17 / 480 + n2 * (37 / 840 + n2 * (209 / 4480 + n2 * (-5569 / 90720))));
  this.gtu[2] = np * (61 / 240 + n2 * (-103 / 140 + n2 * (15061 / 26880 + n2 * (167603 / 181440))));
  np = np * n2;
  this.utg[3] = np * (-4397 / 161280 + n2 * (11 / 504 + n2 * (830251 / 7257600)));
  this.gtu[3] = np * (49561 / 161280 + n2 * (-179 / 168 + n2 * (6601661 / 7257600)));
  np = np * n2;
  this.utg[4] = np * (-4583 / 161280 + n2 * (108847 / 3991680));
  this.gtu[4] = np * (34729 / 80640 + n2 * (-3418889 / 1995840));
  np = np * n2;
  this.utg[5] = np * (-20648693 / 638668800);
  this.gtu[5] = np * (212378941 / 319334400);
  var Z2 = gatg_default(this.cbg, this.lat0);
  this.Zb = -this.Qn * (Z2 + clens_default(this.gtu, 2 * Z2));
}
function forward4(p2) {
  var Ce = adjust_lon_default(p2.x - this.long0, this.over);
  var Cn = p2.y;
  Cn = gatg_default(this.cbg, Cn);
  var sin_Cn = Math.sin(Cn);
  var cos_Cn = Math.cos(Cn);
  var sin_Ce = Math.sin(Ce);
  var cos_Ce = Math.cos(Ce);
  Cn = Math.atan2(sin_Cn, cos_Ce * cos_Cn);
  Ce = asinhy_default(sin_Ce * cos_Cn / hypot_default(sin_Cn, cos_Cn * cos_Ce));
  var tmp = clens_cmplx_default(this.gtu, 2 * Cn, 2 * Ce);
  Cn = Cn + tmp[0];
  Ce = Ce + tmp[1];
  var x;
  var y2;
  if (Math.abs(Ce) <= 2.623395162778) {
    x = this.a * (this.Qn * Ce) + this.x0;
    y2 = this.a * (this.Qn * Cn + this.Zb) + this.y0;
  } else {
    x = Infinity;
    y2 = Infinity;
  }
  p2.x = x;
  p2.y = y2;
  return p2;
}
function inverse4(p2) {
  var Ce = (p2.x - this.x0) * (1 / this.a);
  var Cn = (p2.y - this.y0) * (1 / this.a);
  Cn = (Cn - this.Zb) / this.Qn;
  Ce = Ce / this.Qn;
  var lon;
  var lat;
  if (Math.abs(Ce) <= 2.623395162778) {
    var tmp = clens_cmplx_default(this.utg, 2 * Cn, 2 * Ce);
    Cn = Cn + tmp[0];
    Ce = Ce + tmp[1];
    var sinh_Ce = sinh_default(Ce);
    var sin_Cn = Math.sin(Cn);
    var cos_Cn = Math.cos(Cn);
    var h = hypot_default(sinh_Ce, cos_Cn);
    Ce = Math.atan2(sinh_Ce, cos_Cn);
    Cn = Math.atan2(sin_Cn, h);
    lon = adjust_lon_default(Ce + this.long0, this.over);
    var r2 = sin_Cn * sin_Cn + h * h;
    lat = gatg_default(this.cgb, Cn, (h * h - sin_Cn * sin_Cn) / r2, 2 * sin_Cn * h / r2);
  } else {
    lon = Infinity;
    lat = Infinity;
  }
  p2.x = lon;
  p2.y = lat;
  return p2;
}
var names5 = ["Extended_Transverse_Mercator", "Extended Transverse Mercator", "etmerc"];
var etmerc_default = {
  init: init4,
  forward: forward4,
  inverse: inverse4,
  names: names5
};

// node_modules/proj4/lib/projections/tmerc.js
function init5() {
  var impl = this.approx || this.es === 0 ? tmerc_approx_default : etmerc_default;
  impl.init.apply(this);
  this.forward = impl.forward;
  this.inverse = impl.inverse;
  if (/south[\W_]*orientated/i.test(this.projName)) {
    this.x0 = -this.x0;
    this.y0 = -this.y0;
    if (this.axis === "enu") {
      this.axis = "wsu";
    }
  }
}
var names6 = ["Transverse_Mercator", "Transverse Mercator", "Gauss Kruger", "Gauss_Kruger", "Transverse_Mercator_South_Orientated", "tmerc"];
var tmerc_default = {
  init: init5,
  names: names6
};

// node_modules/proj4/lib/common/adjust_zone.js
function adjust_zone_default(zone, lon) {
  if (zone === void 0) {
    zone = Math.floor((adjust_lon_default(lon) + Math.PI) * 30 / Math.PI) + 1;
    if (zone < 0) {
      return 0;
    } else if (zone > 60) {
      return 60;
    }
  }
  return zone;
}

// node_modules/proj4/lib/projections/utm.js
var dependsOn = "etmerc";
function init6() {
  var zone = adjust_zone_default(this.zone, this.long0);
  if (zone === void 0) {
    throw new Error("unknown utm zone");
  }
  this.lat0 = 0;
  this.long0 = (6 * Math.abs(zone) - 183) * D2R;
  this.x0 = 5e5;
  this.y0 = this.utmSouth ? 1e7 : 0;
  this.k0 = 0.9996;
  etmerc_default.init.apply(this);
  this.forward = etmerc_default.forward;
  this.inverse = etmerc_default.inverse;
}
var names7 = ["Universal Transverse Mercator System", "utm"];
var utm_default = {
  init: init6,
  names: names7,
  dependsOn
};

// node_modules/proj4/lib/common/srat.js
function srat_default(esinp, exp) {
  return Math.pow((1 - esinp) / (1 + esinp), exp);
}

// node_modules/proj4/lib/projections/gauss.js
var MAX_ITER2 = 20;
function init7() {
  var sphi = Math.sin(this.lat0);
  var cphi = Math.cos(this.lat0);
  cphi *= cphi;
  this.rc = Math.sqrt(1 - this.es) / (1 - this.es * sphi * sphi);
  this.C = Math.sqrt(1 + this.es * cphi * cphi / (1 - this.es));
  this.phic0 = Math.asin(sphi / this.C);
  this.ratexp = 0.5 * this.C * this.e;
  this.K = Math.tan(0.5 * this.phic0 + FORTPI) / (Math.pow(Math.tan(0.5 * this.lat0 + FORTPI), this.C) * srat_default(this.e * sphi, this.ratexp));
}
function forward5(p2) {
  var lon = p2.x;
  var lat = p2.y;
  p2.y = 2 * Math.atan(this.K * Math.pow(Math.tan(0.5 * lat + FORTPI), this.C) * srat_default(this.e * Math.sin(lat), this.ratexp)) - HALF_PI;
  p2.x = this.C * lon;
  return p2;
}
function inverse5(p2) {
  var DEL_TOL = 1e-14;
  var lon = p2.x / this.C;
  var lat = p2.y;
  var num = Math.pow(Math.tan(0.5 * lat + FORTPI) / this.K, 1 / this.C);
  for (var i2 = MAX_ITER2; i2 > 0; --i2) {
    lat = 2 * Math.atan(num * srat_default(this.e * Math.sin(p2.y), -0.5 * this.e)) - HALF_PI;
    if (Math.abs(lat - p2.y) < DEL_TOL) {
      break;
    }
    p2.y = lat;
  }
  if (!i2) {
    return null;
  }
  p2.x = lon;
  p2.y = lat;
  return p2;
}
var names8 = ["gauss"];
var gauss_default = {
  init: init7,
  forward: forward5,
  inverse: inverse5,
  names: names8
};

// node_modules/proj4/lib/projections/sterea.js
function init8() {
  gauss_default.init.apply(this);
  if (!this.rc) {
    return;
  }
  this.sinc0 = Math.sin(this.phic0);
  this.cosc0 = Math.cos(this.phic0);
  this.R2 = 2 * this.rc;
  if (!this.title) {
    this.title = "Oblique Stereographic Alternative";
  }
}
function forward6(p2) {
  var sinc, cosc, cosl, k;
  p2.x = adjust_lon_default(p2.x - this.long0, this.over);
  gauss_default.forward.apply(this, [p2]);
  sinc = Math.sin(p2.y);
  cosc = Math.cos(p2.y);
  cosl = Math.cos(p2.x);
  k = this.k0 * this.R2 / (1 + this.sinc0 * sinc + this.cosc0 * cosc * cosl);
  p2.x = k * cosc * Math.sin(p2.x);
  p2.y = k * (this.cosc0 * sinc - this.sinc0 * cosc * cosl);
  p2.x = this.a * p2.x + this.x0;
  p2.y = this.a * p2.y + this.y0;
  return p2;
}
function inverse6(p2) {
  var sinc, cosc, lon, lat, rho;
  p2.x = (p2.x - this.x0) / this.a;
  p2.y = (p2.y - this.y0) / this.a;
  p2.x /= this.k0;
  p2.y /= this.k0;
  if (rho = hypot_default(p2.x, p2.y)) {
    var c2 = 2 * Math.atan2(rho, this.R2);
    sinc = Math.sin(c2);
    cosc = Math.cos(c2);
    lat = Math.asin(cosc * this.sinc0 + p2.y * sinc * this.cosc0 / rho);
    lon = Math.atan2(p2.x * sinc, rho * this.cosc0 * cosc - p2.y * this.sinc0 * sinc);
  } else {
    lat = this.phic0;
    lon = 0;
  }
  p2.x = lon;
  p2.y = lat;
  gauss_default.inverse.apply(this, [p2]);
  p2.x = adjust_lon_default(p2.x + this.long0, this.over);
  return p2;
}
var names9 = ["Stereographic_North_Pole", "Oblique_Stereographic", "sterea", "Oblique Stereographic Alternative", "Double_Stereographic"];
var sterea_default = {
  init: init8,
  forward: forward6,
  inverse: inverse6,
  names: names9
};

// node_modules/proj4/lib/projections/stere.js
function ssfn_(phit, sinphi, eccen) {
  sinphi *= eccen;
  return Math.tan(0.5 * (HALF_PI + phit)) * Math.pow((1 - sinphi) / (1 + sinphi), 0.5 * eccen);
}
function init9() {
  this.coslat0 = Math.cos(this.lat0);
  this.sinlat0 = Math.sin(this.lat0);
  if (this.sphere) {
    if (!isNaN(this.lat_ts) && Math.abs(this.coslat0) <= EPSLN) {
      this.k0 = 0.5 * (1 + sign_default(this.lat0) * Math.sin(this.lat_ts));
    }
  } else {
    if (Math.abs(this.coslat0) <= EPSLN) {
      if (this.lat0 > 0) {
        this.con = 1;
      } else {
        this.con = -1;
      }
    }
    this.cons = Math.sqrt(Math.pow(1 + this.e, 1 + this.e) * Math.pow(1 - this.e, 1 - this.e));
    if (!isNaN(this.lat_ts) && Math.abs(this.coslat0) <= EPSLN && Math.abs(Math.cos(this.lat_ts)) > EPSLN) {
      this.k0 = 0.5 * this.cons * msfnz_default(this.e, Math.sin(this.lat_ts), Math.cos(this.lat_ts)) / tsfnz_default(this.e, this.con * this.lat_ts, this.con * Math.sin(this.lat_ts));
    }
    this.ms1 = msfnz_default(this.e, this.sinlat0, this.coslat0);
    this.X0 = 2 * Math.atan(ssfn_(this.lat0, this.sinlat0, this.e)) - HALF_PI;
    this.cosX0 = Math.cos(this.X0);
    this.sinX0 = Math.sin(this.X0);
  }
}
function forward7(p2) {
  var lon = p2.x;
  var lat = p2.y;
  var sinlat = Math.sin(lat);
  var coslat = Math.cos(lat);
  var A5, X, sinX, cosX, ts, rh;
  var dlon = adjust_lon_default(lon - this.long0, this.over);
  if (Math.abs(Math.abs(lon - this.long0) - Math.PI) <= EPSLN && Math.abs(lat + this.lat0) <= EPSLN) {
    p2.x = NaN;
    p2.y = NaN;
    return p2;
  }
  if (this.sphere) {
    A5 = 2 * this.k0 / (1 + this.sinlat0 * sinlat + this.coslat0 * coslat * Math.cos(dlon));
    p2.x = this.a * A5 * coslat * Math.sin(dlon) + this.x0;
    p2.y = this.a * A5 * (this.coslat0 * sinlat - this.sinlat0 * coslat * Math.cos(dlon)) + this.y0;
    return p2;
  } else {
    X = 2 * Math.atan(ssfn_(lat, sinlat, this.e)) - HALF_PI;
    cosX = Math.cos(X);
    sinX = Math.sin(X);
    if (Math.abs(this.coslat0) <= EPSLN) {
      ts = tsfnz_default(this.e, lat * this.con, this.con * sinlat);
      rh = 2 * this.a * this.k0 * ts / this.cons;
      p2.x = this.x0 + rh * Math.sin(lon - this.long0);
      p2.y = this.y0 - this.con * rh * Math.cos(lon - this.long0);
      return p2;
    } else if (Math.abs(this.sinlat0) < EPSLN) {
      A5 = 2 * this.a * this.k0 / (1 + cosX * Math.cos(dlon));
      p2.y = A5 * sinX;
    } else {
      A5 = 2 * this.a * this.k0 * this.ms1 / (this.cosX0 * (1 + this.sinX0 * sinX + this.cosX0 * cosX * Math.cos(dlon)));
      p2.y = A5 * (this.cosX0 * sinX - this.sinX0 * cosX * Math.cos(dlon)) + this.y0;
    }
    p2.x = A5 * cosX * Math.sin(dlon) + this.x0;
  }
  return p2;
}
function inverse7(p2) {
  p2.x -= this.x0;
  p2.y -= this.y0;
  var lon, lat, ts, ce, Chi;
  var rh = Math.sqrt(p2.x * p2.x + p2.y * p2.y);
  if (this.sphere) {
    var c2 = 2 * Math.atan(rh / (2 * this.a * this.k0));
    lon = this.long0;
    lat = this.lat0;
    if (rh <= EPSLN) {
      p2.x = lon;
      p2.y = lat;
      return p2;
    }
    lat = Math.asin(Math.cos(c2) * this.sinlat0 + p2.y * Math.sin(c2) * this.coslat0 / rh);
    if (Math.abs(this.coslat0) < EPSLN) {
      if (this.lat0 > 0) {
        lon = adjust_lon_default(this.long0 + Math.atan2(p2.x, -1 * p2.y), this.over);
      } else {
        lon = adjust_lon_default(this.long0 + Math.atan2(p2.x, p2.y), this.over);
      }
    } else {
      lon = adjust_lon_default(this.long0 + Math.atan2(p2.x * Math.sin(c2), rh * this.coslat0 * Math.cos(c2) - p2.y * this.sinlat0 * Math.sin(c2)), this.over);
    }
    p2.x = lon;
    p2.y = lat;
    return p2;
  } else {
    if (Math.abs(this.coslat0) <= EPSLN) {
      if (rh <= EPSLN) {
        lat = this.lat0;
        lon = this.long0;
        p2.x = lon;
        p2.y = lat;
        return p2;
      }
      p2.x *= this.con;
      p2.y *= this.con;
      ts = rh * this.cons / (2 * this.a * this.k0);
      lat = this.con * phi2z_default(this.e, ts);
      lon = this.con * adjust_lon_default(this.con * this.long0 + Math.atan2(p2.x, -1 * p2.y), this.over);
    } else {
      ce = 2 * Math.atan(rh * this.cosX0 / (2 * this.a * this.k0 * this.ms1));
      lon = this.long0;
      if (rh <= EPSLN) {
        Chi = this.X0;
      } else {
        Chi = Math.asin(Math.cos(ce) * this.sinX0 + p2.y * Math.sin(ce) * this.cosX0 / rh);
        lon = adjust_lon_default(this.long0 + Math.atan2(p2.x * Math.sin(ce), rh * this.cosX0 * Math.cos(ce) - p2.y * this.sinX0 * Math.sin(ce)), this.over);
      }
      lat = -1 * phi2z_default(this.e, Math.tan(0.5 * (HALF_PI + Chi)));
    }
  }
  p2.x = lon;
  p2.y = lat;
  return p2;
}
var names10 = ["stere", "Stereographic_South_Pole", "Polar_Stereographic_variant_A", "Polar_Stereographic_variant_B", "Polar_Stereographic"];
var stere_default = {
  init: init9,
  forward: forward7,
  inverse: inverse7,
  names: names10,
  ssfn_
};

// node_modules/proj4/lib/projections/somerc.js
function init10() {
  if (!this.k0) {
    this.k0 = 1;
  }
  var phy0 = this.lat0;
  this.lambda0 = this.long0;
  var sinPhy0 = Math.sin(phy0);
  var semiMajorAxis = this.a;
  var invF = this.rf;
  var flattening = 1 / invF;
  var e2 = 2 * flattening - Math.pow(flattening, 2);
  var e3 = this.e = Math.sqrt(e2);
  this.R = this.k0 * semiMajorAxis * Math.sqrt(1 - e2) / (1 - e2 * Math.pow(sinPhy0, 2));
  this.alpha = Math.sqrt(1 + e2 / (1 - e2) * Math.pow(Math.cos(phy0), 4));
  this.b0 = Math.asin(sinPhy0 / this.alpha);
  var k1 = Math.log(Math.tan(Math.PI / 4 + this.b0 / 2));
  var k2 = Math.log(Math.tan(Math.PI / 4 + phy0 / 2));
  var k3 = Math.log((1 + e3 * sinPhy0) / (1 - e3 * sinPhy0));
  this.K = k1 - this.alpha * k2 + this.alpha * e3 / 2 * k3;
}
function forward8(p2) {
  var Sa1 = Math.log(Math.tan(Math.PI / 4 - p2.y / 2));
  var Sa2 = this.e / 2 * Math.log((1 + this.e * Math.sin(p2.y)) / (1 - this.e * Math.sin(p2.y)));
  var S2 = -this.alpha * (Sa1 + Sa2) + this.K;
  var b2 = 2 * (Math.atan(Math.exp(S2)) - Math.PI / 4);
  var I2 = this.alpha * (p2.x - this.lambda0);
  var rotI = Math.atan(Math.sin(I2) / (Math.sin(this.b0) * Math.tan(b2) + Math.cos(this.b0) * Math.cos(I2)));
  var rotB = Math.asin(Math.cos(this.b0) * Math.sin(b2) - Math.sin(this.b0) * Math.cos(b2) * Math.cos(I2));
  p2.y = this.R / 2 * Math.log((1 + Math.sin(rotB)) / (1 - Math.sin(rotB))) + this.y0;
  p2.x = this.R * rotI + this.x0;
  return p2;
}
function inverse8(p2) {
  var Y = p2.x - this.x0;
  var X = p2.y - this.y0;
  var rotI = Y / this.R;
  var rotB = 2 * (Math.atan(Math.exp(X / this.R)) - Math.PI / 4);
  var b2 = Math.asin(Math.cos(this.b0) * Math.sin(rotB) + Math.sin(this.b0) * Math.cos(rotB) * Math.cos(rotI));
  var I2 = Math.atan(Math.sin(rotI) / (Math.cos(this.b0) * Math.cos(rotI) - Math.sin(this.b0) * Math.tan(rotB)));
  var lambda = this.lambda0 + I2 / this.alpha;
  var S2 = 0;
  var phy = b2;
  var prevPhy = -1e3;
  var iteration = 0;
  while (Math.abs(phy - prevPhy) > 1e-7) {
    if (++iteration > 20) {
      return;
    }
    S2 = 1 / this.alpha * (Math.log(Math.tan(Math.PI / 4 + b2 / 2)) - this.K) + this.e * Math.log(Math.tan(Math.PI / 4 + Math.asin(this.e * Math.sin(phy)) / 2));
    prevPhy = phy;
    phy = 2 * Math.atan(Math.exp(S2)) - Math.PI / 2;
  }
  p2.x = lambda;
  p2.y = phy;
  return p2;
}
var names11 = ["somerc"];
var somerc_default = {
  init: init10,
  forward: forward8,
  inverse: inverse8,
  names: names11
};

// node_modules/proj4/lib/projections/omerc.js
var TOL = 1e-7;
function isTypeA(P2) {
  var typeAProjections = ["Hotine_Oblique_Mercator", "Hotine_Oblique_Mercator_variant_A", "Hotine_Oblique_Mercator_Azimuth_Natural_Origin"];
  var projectionName = typeof P2.projName === "object" ? Object.keys(P2.projName)[0] : P2.projName;
  return "no_uoff" in P2 || "no_off" in P2 || typeAProjections.indexOf(projectionName) !== -1 || typeAProjections.indexOf(getNormalizedProjName(projectionName)) !== -1;
}
function init11() {
  var con, com, cosph0, D, F, H, L, sinph0, p2, J, gamma = 0, gamma0, lamc = 0, lam1 = 0, lam2 = 0, phi1 = 0, phi2 = 0, alpha_c = 0;
  if (!this.k0) {
    this.k0 = 1;
  }
  this.no_off = isTypeA(this);
  this.no_rot = "no_rot" in this;
  var alp = false;
  if ("alpha" in this) {
    alp = true;
  }
  var gam = false;
  if ("rectified_grid_angle" in this) {
    gam = true;
  }
  if (alp) {
    alpha_c = this.alpha;
  }
  if (gam) {
    gamma = this.rectified_grid_angle;
    if (!alp) {
      alpha_c = 0;
      alp = true;
    }
  }
  if (alp || gam) {
    lamc = this.longc;
  } else {
    lam1 = this.long1;
    phi1 = this.lat1;
    lam2 = this.long2;
    phi2 = this.lat2;
    if (Math.abs(phi1 - phi2) <= TOL || (con = Math.abs(phi1)) <= TOL || Math.abs(con - HALF_PI) <= TOL || Math.abs(Math.abs(this.lat0) - HALF_PI) <= TOL || Math.abs(Math.abs(phi2) - HALF_PI) <= TOL) {
      throw new Error();
    }
  }
  var one_es = 1 - this.es;
  com = Math.sqrt(one_es);
  if (Math.abs(this.lat0) > EPSLN) {
    sinph0 = Math.sin(this.lat0);
    cosph0 = Math.cos(this.lat0);
    con = 1 - this.es * sinph0 * sinph0;
    this.B = cosph0 * cosph0;
    this.B = Math.sqrt(1 + this.es * this.B * this.B / one_es);
    this.A = this.B * this.k0 * com / con;
    D = this.B * com / (cosph0 * Math.sqrt(con));
    F = D * D - 1;
    if (F <= 0) {
      F = 0;
    } else {
      F = Math.sqrt(F);
      if (this.lat0 < 0) {
        F = -F;
      }
    }
    this.E = F += D;
    this.E *= Math.pow(tsfnz_default(this.e, this.lat0, sinph0), this.B);
  } else {
    this.B = 1 / com;
    this.A = this.k0;
    this.E = D = F = 1;
  }
  if (alp || gam) {
    if (alp) {
      gamma0 = Math.asin(Math.sin(alpha_c) / D);
      if (!gam) {
        gamma = alpha_c;
      }
    } else {
      gamma0 = gamma;
      alpha_c = Math.asin(D * Math.sin(gamma0));
    }
    this.lam0 = lamc - Math.asin(0.5 * (F - 1 / F) * Math.tan(gamma0)) / this.B;
  } else {
    H = Math.pow(tsfnz_default(this.e, phi1, Math.sin(phi1)), this.B);
    L = Math.pow(tsfnz_default(this.e, phi2, Math.sin(phi2)), this.B);
    F = this.E / H;
    p2 = (L - H) / (L + H);
    J = this.E * this.E;
    J = (J - L * H) / (J + L * H);
    con = lam1 - lam2;
    if (con < -Math.PI) {
      lam2 -= TWO_PI;
    } else if (con > Math.PI) {
      lam2 += TWO_PI;
    }
    this.lam0 = adjust_lon_default(0.5 * (lam1 + lam2) - Math.atan(J * Math.tan(0.5 * this.B * (lam1 - lam2)) / p2) / this.B, this.over);
    gamma0 = Math.atan(2 * Math.sin(this.B * adjust_lon_default(lam1 - this.lam0, this.over)) / (F - 1 / F));
    gamma = alpha_c = Math.asin(D * Math.sin(gamma0));
  }
  this.singam = Math.sin(gamma0);
  this.cosgam = Math.cos(gamma0);
  this.sinrot = Math.sin(gamma);
  this.cosrot = Math.cos(gamma);
  this.rB = 1 / this.B;
  this.ArB = this.A * this.rB;
  this.BrA = 1 / this.ArB;
  if (this.no_off) {
    this.u_0 = 0;
  } else {
    this.u_0 = Math.abs(this.ArB * Math.atan(Math.sqrt(D * D - 1) / Math.cos(alpha_c)));
    if (this.lat0 < 0) {
      this.u_0 = -this.u_0;
    }
  }
  F = 0.5 * gamma0;
  this.v_pole_n = this.ArB * Math.log(Math.tan(FORTPI - F));
  this.v_pole_s = this.ArB * Math.log(Math.tan(FORTPI + F));
}
function forward9(p2) {
  var coords = {};
  var S2, T, U, V2, W2, temp, u2, v;
  p2.x = p2.x - this.lam0;
  if (Math.abs(Math.abs(p2.y) - HALF_PI) > EPSLN) {
    W2 = this.E / Math.pow(tsfnz_default(this.e, p2.y, Math.sin(p2.y)), this.B);
    temp = 1 / W2;
    S2 = 0.5 * (W2 - temp);
    T = 0.5 * (W2 + temp);
    V2 = Math.sin(this.B * p2.x);
    U = (S2 * this.singam - V2 * this.cosgam) / T;
    if (Math.abs(Math.abs(U) - 1) < EPSLN) {
      throw new Error();
    }
    v = 0.5 * this.ArB * Math.log((1 - U) / (1 + U));
    temp = Math.cos(this.B * p2.x);
    if (Math.abs(temp) < TOL) {
      u2 = this.A * p2.x;
    } else {
      u2 = this.ArB * Math.atan2(S2 * this.cosgam + V2 * this.singam, temp);
    }
  } else {
    v = p2.y > 0 ? this.v_pole_n : this.v_pole_s;
    u2 = this.ArB * p2.y;
  }
  if (this.no_rot) {
    coords.x = u2;
    coords.y = v;
  } else {
    u2 -= this.u_0;
    coords.x = v * this.cosrot + u2 * this.sinrot;
    coords.y = u2 * this.cosrot - v * this.sinrot;
  }
  coords.x = this.a * coords.x + this.x0;
  coords.y = this.a * coords.y + this.y0;
  if (p2.z !== void 0) {
    coords.z = p2.z;
  }
  if (p2.m !== void 0) {
    coords.m = p2.m;
  }
  return coords;
}
function inverse9(p2) {
  var u2, v, Qp, Sp, Tp, Vp, Up;
  var coords = {};
  p2.x = (p2.x - this.x0) * (1 / this.a);
  p2.y = (p2.y - this.y0) * (1 / this.a);
  if (this.no_rot) {
    v = p2.y;
    u2 = p2.x;
  } else {
    v = p2.x * this.cosrot - p2.y * this.sinrot;
    u2 = p2.y * this.cosrot + p2.x * this.sinrot + this.u_0;
  }
  Qp = Math.exp(-this.BrA * v);
  Sp = 0.5 * (Qp - 1 / Qp);
  Tp = 0.5 * (Qp + 1 / Qp);
  Vp = Math.sin(this.BrA * u2);
  Up = (Vp * this.cosgam + Sp * this.singam) / Tp;
  if (Math.abs(Math.abs(Up) - 1) < EPSLN) {
    coords.x = 0;
    coords.y = Up < 0 ? -HALF_PI : HALF_PI;
  } else {
    coords.y = this.E / Math.sqrt((1 + Up) / (1 - Up));
    coords.y = phi2z_default(this.e, Math.pow(coords.y, 1 / this.B));
    if (coords.y === Infinity) {
      throw new Error();
    }
    coords.x = -this.rB * Math.atan2(Sp * this.cosgam - Vp * this.singam, Math.cos(this.BrA * u2));
  }
  coords.x += this.lam0;
  if (p2.z !== void 0) {
    coords.z = p2.z;
  }
  if (p2.m !== void 0) {
    coords.m = p2.m;
  }
  return coords;
}
var names12 = ["Hotine_Oblique_Mercator", "Hotine Oblique Mercator", "Hotine_Oblique_Mercator_variant_A", "Hotine_Oblique_Mercator_Variant_B", "Hotine_Oblique_Mercator_Azimuth_Natural_Origin", "Hotine_Oblique_Mercator_Two_Point_Natural_Origin", "Hotine_Oblique_Mercator_Azimuth_Center", "Oblique_Mercator", "omerc"];
var omerc_default = {
  init: init11,
  forward: forward9,
  inverse: inverse9,
  names: names12
};

// node_modules/proj4/lib/projections/lcc.js
function init12() {
  if (!this.lat2) {
    this.lat2 = this.lat1;
  }
  if (!this.k0) {
    this.k0 = 1;
  }
  if (/west[\W_]*orientated/i.test(this.projName)) {
    this.x0 = -this.x0;
    if (this.axis === "enu") {
      this.axis = "wnu";
    }
  }
  if (Math.abs(this.lat1 + this.lat2) < EPSLN) {
    return;
  }
  var temp = this.b / this.a;
  this.e = Math.sqrt(1 - temp * temp);
  var sin1 = Math.sin(this.lat1);
  var cos1 = Math.cos(this.lat1);
  var ms1 = msfnz_default(this.e, sin1, cos1);
  var ts1 = tsfnz_default(this.e, this.lat1, sin1);
  var sin2 = Math.sin(this.lat2);
  var cos2 = Math.cos(this.lat2);
  var ms2 = msfnz_default(this.e, sin2, cos2);
  var ts2 = tsfnz_default(this.e, this.lat2, sin2);
  var ts0 = tsfnz_default(this.e, this.lat0, Math.sin(this.lat0));
  if (Math.abs(this.lat1 - this.lat2) > EPSLN) {
    this.ns = Math.log(ms1 / ms2) / Math.log(ts1 / ts2);
  } else {
    this.ns = sin1;
  }
  if (isNaN(this.ns)) {
    this.ns = sin1;
  }
  this.f0 = ms1 / (this.ns * Math.pow(ts1, this.ns));
  this.rh = Math.abs(Math.abs(this.lat0) - HALF_PI) < EPSLN ? 0 : this.a * this.f0 * Math.pow(ts0, this.ns);
  if (!this.title) {
    this.title = "Lambert Conformal Conic";
  }
}
function forward10(p2) {
  var lon = p2.x;
  var lat = p2.y;
  if (Math.abs(2 * Math.abs(lat) - Math.PI) <= EPSLN) {
    lat = sign_default(lat) * (HALF_PI - 2 * EPSLN);
  }
  var con = Math.abs(Math.abs(lat) - HALF_PI);
  var ts, rh1;
  if (con > EPSLN) {
    ts = tsfnz_default(this.e, lat, Math.sin(lat));
    rh1 = this.a * this.f0 * Math.pow(ts, this.ns);
  } else {
    con = lat * this.ns;
    if (con <= 0) {
      return null;
    }
    rh1 = 0;
  }
  var theta = this.ns * adjust_lon_default(lon - this.long0, this.over);
  p2.x = this.k0 * (rh1 * Math.sin(theta)) + this.x0;
  p2.y = this.k0 * (this.rh - rh1 * Math.cos(theta)) + this.y0;
  return p2;
}
function inverse10(p2) {
  var rh1, con, ts;
  var lat, lon;
  var x = (p2.x - this.x0) / this.k0;
  var y2 = this.rh - (p2.y - this.y0) / this.k0;
  if (this.ns > 0) {
    rh1 = Math.sqrt(x * x + y2 * y2);
    con = 1;
  } else {
    rh1 = -Math.sqrt(x * x + y2 * y2);
    con = -1;
  }
  var theta = 0;
  if (rh1 !== 0) {
    theta = Math.atan2(con * x, con * y2);
  }
  if (rh1 !== 0 || this.ns > 0) {
    con = 1 / this.ns;
    ts = Math.pow(rh1 / (this.a * this.f0), con);
    lat = phi2z_default(this.e, ts);
    if (lat === -9999) {
      return null;
    }
  } else {
    lat = -HALF_PI;
  }
  lon = adjust_lon_default(theta / this.ns + this.long0, this.over);
  p2.x = lon;
  p2.y = lat;
  return p2;
}
var names13 = [
  "Lambert Tangential Conformal Conic Projection",
  "Lambert_Conformal_Conic",
  "Lambert_Conformal_Conic_1SP",
  "Lambert_Conformal_Conic_2SP",
  "lcc",
  "Lambert Conic Conformal (1SP)",
  "Lambert Conic Conformal (2SP)",
  "Lambert Conic Conformal (West Orientated)",
  "Lambert_Conic_Conformal_(West_Orientated)"
];
var lcc_default = {
  init: init12,
  forward: forward10,
  inverse: inverse10,
  names: names13
};

// node_modules/proj4/lib/projections/krovak.js
var X0 = 1089e3;
var Y0 = 654e3;
var C1 = 0.02946529277;
var C2 = 0.02515965696;
var C3 = 1193845912e-16;
var C4 = -4668270147e-16;
var C5 = 9233980362e-21;
var C6 = 1523735715e-21;
var C7 = 1696780024e-27;
var C8 = 4408314235e-27;
var C9 = -8331083518e-33;
var C10 = -3689471323e-33;
function modKrovakCorrection(xr, yr) {
  var xr2 = xr * xr;
  var yr2 = yr * yr;
  var xr4 = xr2 * xr2;
  var yr4 = yr2 * yr2;
  return [
    C1 + C3 * xr - C4 * yr - 2 * C6 * xr * yr + C5 * (xr2 - yr2) + C7 * xr * (xr2 - 3 * yr2) - C8 * yr * (3 * xr2 - yr2) + 4 * C9 * xr * yr * (xr2 - yr2) + C10 * (xr4 + yr4 - 6 * xr2 * yr2),
    C2 + C3 * yr + C4 * xr + 2 * C5 * xr * yr + C6 * (xr2 - yr2) + C8 * xr * (xr2 - 3 * yr2) + C7 * yr * (3 * xr2 - yr2) - 4 * C10 * xr * yr * (xr2 - yr2) + C9 * (xr4 + yr4 - 6 * xr2 * yr2)
  ];
}
function init13() {
  var name = getNormalizedProjName(this.projName).toLowerCase();
  this.modified = name === "mod_krovak" || name.indexOf("krovak_modified") === 0;
  this.a = 6377397155e-3;
  this.es = 0.006674372230614;
  this.e = Math.sqrt(this.es);
  if (!this.lat0) {
    this.lat0 = 0.863937979737193;
  }
  if (!this.long0) {
    this.long0 = 0.7417649320975901 - 0.308341501185665;
  }
  if (!this.k0) {
    this.k0 = 0.9999;
  }
  this.s45 = 0.785398163397448;
  this.s90 = 2 * this.s45;
  this.fi0 = this.lat0;
  this.e2 = this.es;
  this.e = Math.sqrt(this.e2);
  this.alfa = Math.sqrt(1 + this.e2 * Math.pow(Math.cos(this.fi0), 4) / (1 - this.e2));
  this.uq = 1.04216856380474;
  this.u0 = Math.asin(Math.sin(this.fi0) / this.alfa);
  this.g = Math.pow((1 + this.e * Math.sin(this.fi0)) / (1 - this.e * Math.sin(this.fi0)), this.alfa * this.e / 2);
  this.k = Math.tan(this.u0 / 2 + this.s45) / Math.pow(Math.tan(this.fi0 / 2 + this.s45), this.alfa) * this.g;
  this.k1 = this.k0;
  this.n0 = this.a * Math.sqrt(1 - this.e2) / (1 - this.e2 * Math.pow(Math.sin(this.fi0), 2));
  this.s0 = 1.37008346281555;
  this.n = Math.sin(this.s0);
  this.ro0 = this.k1 * this.n0 / Math.tan(this.s0);
  this.ad = this.s90 - this.uq;
}
function forward11(p2) {
  var gfi, u2, deltav, s2, d2, eps, ro, dxy;
  var lon = p2.x;
  var lat = p2.y;
  var delta_lon = adjust_lon_default(lon - this.long0, this.over);
  gfi = Math.pow((1 + this.e * Math.sin(lat)) / (1 - this.e * Math.sin(lat)), this.alfa * this.e / 2);
  u2 = 2 * (Math.atan(this.k * Math.pow(Math.tan(lat / 2 + this.s45), this.alfa) / gfi) - this.s45);
  deltav = -delta_lon * this.alfa;
  s2 = Math.asin(Math.cos(this.ad) * Math.sin(u2) + Math.sin(this.ad) * Math.cos(u2) * Math.cos(deltav));
  d2 = Math.asin(Math.cos(u2) * Math.sin(deltav) / Math.cos(s2));
  eps = this.n * d2;
  ro = this.ro0 * Math.pow(Math.tan(this.s0 / 2 + this.s45), this.n) / Math.pow(Math.tan(s2 / 2 + this.s45), this.n);
  p2.y = ro * Math.cos(eps) / 1;
  p2.x = ro * Math.sin(eps) / 1;
  if (this.modified) {
    dxy = modKrovakCorrection(p2.y - X0, p2.x - Y0);
    p2.y -= dxy[0];
    p2.x -= dxy[1];
  }
  p2.y += this.y0;
  p2.x += this.x0;
  if (!this.czech) {
    p2.y *= -1;
    p2.x *= -1;
  }
  return p2;
}
function inverse11(p2) {
  var u2, deltav, s2, d2, eps, ro, fi1, dxy;
  var ok;
  var tmp = p2.x;
  p2.x = p2.y;
  p2.y = tmp;
  if (!this.czech) {
    p2.y *= -1;
    p2.x *= -1;
  }
  p2.x -= this.y0;
  p2.y -= this.x0;
  if (this.modified) {
    dxy = modKrovakCorrection(p2.x - X0, p2.y - Y0);
    p2.x += dxy[0];
    p2.y += dxy[1];
  }
  ro = Math.sqrt(p2.x * p2.x + p2.y * p2.y);
  eps = Math.atan2(p2.y, p2.x);
  d2 = eps / Math.sin(this.s0);
  s2 = 2 * (Math.atan(Math.pow(this.ro0 / ro, 1 / this.n) * Math.tan(this.s0 / 2 + this.s45)) - this.s45);
  u2 = Math.asin(Math.cos(this.ad) * Math.sin(s2) - Math.sin(this.ad) * Math.cos(s2) * Math.cos(d2));
  deltav = Math.asin(Math.cos(s2) * Math.sin(d2) / Math.cos(u2));
  p2.x = this.long0 - deltav / this.alfa;
  fi1 = u2;
  ok = 0;
  var iter = 0;
  do {
    p2.y = 2 * (Math.atan(Math.pow(this.k, -1 / this.alfa) * Math.pow(Math.tan(u2 / 2 + this.s45), 1 / this.alfa) * Math.pow((1 + this.e * Math.sin(fi1)) / (1 - this.e * Math.sin(fi1)), this.e / 2)) - this.s45);
    if (Math.abs(fi1 - p2.y) < 1e-10) {
      ok = 1;
    }
    fi1 = p2.y;
    iter += 1;
  } while (ok === 0 && iter < 15);
  if (iter >= 15) {
    return null;
  }
  return p2;
}
var names14 = ["Krovak", "Krovak Modified", "Krovak (North Orientated)", "Krovak Modified (North Orientated)", "krovak", "mod_krovak"];
var krovak_default = {
  init: init13,
  forward: forward11,
  inverse: inverse11,
  names: names14
};

// node_modules/proj4/lib/common/adjust_lat.js
function adjust_lat_default(x) {
  return Math.abs(x) < HALF_PI ? x : x - sign_default(x) * Math.PI;
}

// node_modules/proj4/lib/projections/cass.js
function init14() {
  this.hyperbolic = Boolean(this.hyperbolic) || getNormalizedProjName(this.projName).toLowerCase() === "hyperbolic_cassini_soldner";
  if (!this.sphere) {
    this.en = pj_enfn_default(this.es);
    this.m0 = pj_mlfn_default(this.lat0, Math.sin(this.lat0), Math.cos(this.lat0), this.en);
  }
}
function e_fwd(lam, phi) {
  var es = this.es;
  var sinphi = Math.sin(phi);
  var cosphi = Math.cos(phi);
  var M2 = pj_mlfn_default(phi, sinphi, cosphi, this.en);
  var nu = 1 / Math.sqrt(1 - es * sinphi * sinphi);
  var tanphi = Math.tan(phi);
  var T = tanphi * tanphi;
  var A5 = lam * cosphi;
  var C11 = es * cosphi * cosphi / (1 - es);
  var A22 = A5 * A5;
  var x = nu * A5 * (1 - A22 * T * (1 / 6 + (8 - T + 8 * C11) * A22 / 120));
  var y2 = M2 - this.m0 + nu * tanphi * A22 * (0.5 + (5 - T + 6 * C11) * A22 / 24);
  if (this.hyperbolic) {
    var rho = nu * nu * nu * (1 - es);
    y2 -= y2 * y2 * y2 / (6 * rho * nu);
  }
  return [x, y2];
}
function generic_inverse_2d(fwd, x, y2, lam, phi) {
  var deriv_lam_X = 0;
  var deriv_lam_Y = 0;
  var deriv_phi_X = 0;
  var deriv_phi_Y = 0;
  for (var i2 = 0; i2 < 15; i2++) {
    var xyApprox = fwd(lam, phi);
    var deltaX = xyApprox[0] - x;
    var deltaY = xyApprox[1] - y2;
    if (Math.abs(deltaX) < 1e-12 && Math.abs(deltaY) < 1e-12) {
      return [lam, phi];
    }
    if (i2 === 0 || Math.abs(deltaX) > 1e-6 || Math.abs(deltaY) > 1e-6) {
      var dLam = lam > 0 ? -1e-6 : 1e-6;
      var xy2 = fwd(lam + dLam, phi);
      var deriv_X_lam = (xy2[0] - xyApprox[0]) / dLam;
      var deriv_Y_lam = (xy2[1] - xyApprox[1]) / dLam;
      var dPhi = phi > 0 ? -1e-6 : 1e-6;
      xy2 = fwd(lam, phi + dPhi);
      var deriv_X_phi = (xy2[0] - xyApprox[0]) / dPhi;
      var deriv_Y_phi = (xy2[1] - xyApprox[1]) / dPhi;
      var det = deriv_X_lam * deriv_Y_phi - deriv_X_phi * deriv_Y_lam;
      if (det !== 0) {
        deriv_lam_X = deriv_Y_phi / det;
        deriv_lam_Y = -deriv_X_phi / det;
        deriv_phi_X = -deriv_Y_lam / det;
        deriv_phi_Y = deriv_X_lam / det;
      }
    }
    lam -= Math.max(Math.min(deltaX * deriv_lam_X + deltaY * deriv_lam_Y, 0.3), -0.3);
    lam = Math.max(Math.min(lam, Math.PI), -Math.PI);
    phi -= Math.max(Math.min(deltaX * deriv_phi_X + deltaY * deriv_phi_Y, 0.3), -0.3);
    phi = Math.max(Math.min(phi, HALF_PI), -HALF_PI);
  }
  return null;
}
function forward12(p2) {
  var x, y2;
  var lam = p2.x;
  var phi = p2.y;
  lam = adjust_lon_default(lam - this.long0, this.over);
  if (this.sphere) {
    x = this.a * Math.asin(Math.cos(phi) * Math.sin(lam));
    y2 = this.a * (Math.atan2(Math.tan(phi), Math.cos(lam)) - this.lat0);
  } else {
    var xy = e_fwd.call(this, lam, phi);
    x = this.a * xy[0];
    y2 = this.a * xy[1];
  }
  p2.x = x + this.x0;
  p2.y = y2 + this.y0;
  return p2;
}
function inverse12(p2) {
  p2.x -= this.x0;
  p2.y -= this.y0;
  var x = p2.x / this.a;
  var y2 = p2.y / this.a;
  var phi, lam;
  if (this.sphere) {
    var dd = y2 + this.lat0;
    phi = Math.asin(Math.sin(dd) * Math.cos(x));
    lam = Math.atan2(Math.tan(x), Math.cos(dd));
  } else {
    var es = this.es;
    var phi1 = pj_inv_mlfn_default(this.m0 + y2, es, this.en);
    if (Math.abs(Math.abs(phi1) - HALF_PI) <= EPSLN) {
      p2.x = this.long0;
      p2.y = HALF_PI;
      if (y2 < 0) {
        p2.y *= -1;
      }
      return p2;
    }
    var tanphi1 = Math.tan(phi1);
    var T1 = tanphi1 * tanphi1;
    var sinphi1 = Math.sin(phi1);
    var nu1 = 1 / Math.sqrt(1 - es * sinphi1 * sinphi1);
    var rho1 = nu1 * nu1 * nu1 * (1 - es);
    var D = x / nu1;
    var D2 = D * D;
    phi = phi1 - nu1 * tanphi1 / rho1 * D2 * (0.5 - (1 + 3 * T1) * D2 / 24);
    lam = D * (1 - T1 * D2 * (1 / 3 - (1 + 3 * T1) * D2 / 15)) / Math.cos(phi1);
    var lp = generic_inverse_2d(e_fwd.bind(this), x, y2, lam, phi);
    if (!lp) {
      return null;
    }
    lam = lp[0];
    phi = lp[1];
  }
  p2.x = adjust_lon_default(lam + this.long0, this.over);
  p2.y = this.sphere ? adjust_lat_default(phi) : phi;
  return p2;
}
var names15 = ["Cassini", "Cassini_Soldner", "Hyperbolic_Cassini_Soldner", "cass"];
var cass_default = {
  init: init14,
  forward: forward12,
  inverse: inverse12,
  names: names15
};

// node_modules/proj4/lib/common/qsfnz.js
function qsfnz_default(eccent, sinphi) {
  var con;
  if (eccent > 1e-7) {
    con = eccent * sinphi;
    return (1 - eccent * eccent) * (sinphi / (1 - con * con) - 0.5 / eccent * Math.log((1 - con) / (1 + con)));
  } else {
    return 2 * sinphi;
  }
}

// node_modules/proj4/lib/common/authset.js
var P00 = 0.3333333333333333;
var P01 = 0.17222222222222222;
var P02 = 0.10257936507936508;
var P10 = 0.06388888888888888;
var P11 = 0.0664021164021164;
var P20 = 0.016415012942191543;
function authset(es) {
  var t2;
  var APA = [];
  APA[0] = es * P00;
  t2 = es * es;
  APA[0] += t2 * P01;
  APA[1] = t2 * P10;
  t2 *= es;
  APA[0] += t2 * P02;
  APA[1] += t2 * P11;
  APA[2] = t2 * P20;
  return APA;
}

// node_modules/proj4/lib/common/authlat.js
function authlat(beta, APA) {
  var t2 = beta + beta;
  return beta + APA[0] * Math.sin(t2) + APA[1] * Math.sin(t2 + t2) + APA[2] * Math.sin(t2 + t2 + t2);
}

// node_modules/proj4/lib/projections/laea.js
var S_POLE = 1;
var N_POLE = 2;
var EQUIT = 3;
var OBLIQ = 4;
function init15() {
  var t2 = Math.abs(this.lat0);
  if (Math.abs(t2 - HALF_PI) < EPSLN) {
    this.mode = this.lat0 < 0 ? S_POLE : N_POLE;
  } else if (Math.abs(t2) < EPSLN) {
    this.mode = EQUIT;
  } else {
    this.mode = OBLIQ;
  }
  if (this.es > 0) {
    var sinphi;
    this.qp = qsfnz_default(this.e, 1);
    this.mmf = 0.5 / (1 - this.es);
    this.apa = authset(this.es);
    switch (this.mode) {
      case N_POLE:
        this.dd = 1;
        break;
      case S_POLE:
        this.dd = 1;
        break;
      case EQUIT:
        this.rq = Math.sqrt(0.5 * this.qp);
        this.dd = 1 / this.rq;
        this.xmf = 1;
        this.ymf = 0.5 * this.qp;
        break;
      case OBLIQ:
        this.rq = Math.sqrt(0.5 * this.qp);
        sinphi = Math.sin(this.lat0);
        this.sinb1 = qsfnz_default(this.e, sinphi) / this.qp;
        this.cosb1 = Math.sqrt(1 - this.sinb1 * this.sinb1);
        this.dd = Math.cos(this.lat0) / (Math.sqrt(1 - this.es * sinphi * sinphi) * this.rq * this.cosb1);
        this.ymf = (this.xmf = this.rq) / this.dd;
        this.xmf *= this.dd;
        break;
    }
  } else {
    if (this.mode === OBLIQ) {
      this.sinph0 = Math.sin(this.lat0);
      this.cosph0 = Math.cos(this.lat0);
    }
  }
}
function forward13(p2) {
  var x, y2, coslam, sinlam, sinphi, q, sinb, cosb, b2, cosphi;
  var lam = p2.x;
  var phi = p2.y;
  lam = adjust_lon_default(lam - this.long0, this.over);
  if (this.sphere) {
    sinphi = Math.sin(phi);
    cosphi = Math.cos(phi);
    coslam = Math.cos(lam);
    if (this.mode === this.OBLIQ || this.mode === this.EQUIT) {
      y2 = this.mode === this.EQUIT ? 1 + cosphi * coslam : 1 + this.sinph0 * sinphi + this.cosph0 * cosphi * coslam;
      if (y2 <= EPSLN) {
        return null;
      }
      y2 = Math.sqrt(2 / y2);
      x = y2 * cosphi * Math.sin(lam);
      y2 *= this.mode === this.EQUIT ? sinphi : this.cosph0 * sinphi - this.sinph0 * cosphi * coslam;
    } else if (this.mode === this.N_POLE || this.mode === this.S_POLE) {
      if (this.mode === this.N_POLE) {
        coslam = -coslam;
      }
      if (Math.abs(phi + this.lat0) < EPSLN) {
        return null;
      }
      y2 = FORTPI - phi * 0.5;
      y2 = 2 * (this.mode === this.S_POLE ? Math.cos(y2) : Math.sin(y2));
      x = y2 * Math.sin(lam);
      y2 *= coslam;
    }
  } else {
    sinb = 0;
    cosb = 0;
    b2 = 0;
    coslam = Math.cos(lam);
    sinlam = Math.sin(lam);
    sinphi = Math.sin(phi);
    q = qsfnz_default(this.e, sinphi);
    if (this.mode === this.OBLIQ || this.mode === this.EQUIT) {
      sinb = q / this.qp;
      cosb = Math.sqrt(1 - sinb * sinb);
    }
    switch (this.mode) {
      case this.OBLIQ:
        b2 = 1 + this.sinb1 * sinb + this.cosb1 * cosb * coslam;
        break;
      case this.EQUIT:
        b2 = 1 + cosb * coslam;
        break;
      case this.N_POLE:
        b2 = HALF_PI + phi;
        q = this.qp - q;
        break;
      case this.S_POLE:
        b2 = phi - HALF_PI;
        q = this.qp + q;
        break;
    }
    if (Math.abs(b2) < EPSLN) {
      return null;
    }
    switch (this.mode) {
      case this.OBLIQ:
      case this.EQUIT:
        b2 = Math.sqrt(2 / b2);
        if (this.mode === this.OBLIQ) {
          y2 = this.ymf * b2 * (this.cosb1 * sinb - this.sinb1 * cosb * coslam);
        } else {
          y2 = (b2 = Math.sqrt(2 / (1 + cosb * coslam))) * sinb * this.ymf;
        }
        x = this.xmf * b2 * cosb * sinlam;
        break;
      case this.N_POLE:
      case this.S_POLE:
        if (q >= 0) {
          x = (b2 = Math.sqrt(q)) * sinlam;
          y2 = coslam * (this.mode === this.S_POLE ? b2 : -b2);
        } else {
          x = y2 = 0;
        }
        break;
    }
  }
  p2.x = this.a * x + this.x0;
  p2.y = this.a * y2 + this.y0;
  return p2;
}
function inverse13(p2) {
  p2.x -= this.x0;
  p2.y -= this.y0;
  var x = p2.x / this.a;
  var y2 = p2.y / this.a;
  var lam, phi, cCe, sCe, q, rho, ab;
  if (this.sphere) {
    var cosz = 0, rh, sinz = 0;
    rh = Math.sqrt(x * x + y2 * y2);
    phi = rh * 0.5;
    if (phi > 1) {
      return null;
    }
    phi = 2 * Math.asin(phi);
    if (this.mode === this.OBLIQ || this.mode === this.EQUIT) {
      sinz = Math.sin(phi);
      cosz = Math.cos(phi);
    }
    switch (this.mode) {
      case this.EQUIT:
        phi = Math.abs(rh) <= EPSLN ? 0 : Math.asin(y2 * sinz / rh);
        x *= sinz;
        y2 = cosz * rh;
        break;
      case this.OBLIQ:
        phi = Math.abs(rh) <= EPSLN ? this.lat0 : Math.asin(cosz * this.sinph0 + y2 * sinz * this.cosph0 / rh);
        x *= sinz * this.cosph0;
        y2 = (cosz - Math.sin(phi) * this.sinph0) * rh;
        break;
      case this.N_POLE:
        y2 = -y2;
        phi = HALF_PI - phi;
        break;
      case this.S_POLE:
        phi -= HALF_PI;
        break;
    }
    lam = y2 === 0 && (this.mode === this.EQUIT || this.mode === this.OBLIQ) ? 0 : Math.atan2(x, y2);
  } else {
    ab = 0;
    if (this.mode === this.OBLIQ || this.mode === this.EQUIT) {
      x /= this.dd;
      y2 *= this.dd;
      rho = Math.sqrt(x * x + y2 * y2);
      if (rho < EPSLN) {
        p2.x = this.long0;
        p2.y = this.lat0;
        return p2;
      }
      sCe = 2 * Math.asin(0.5 * rho / this.rq);
      cCe = Math.cos(sCe);
      x *= sCe = Math.sin(sCe);
      if (this.mode === this.OBLIQ) {
        ab = cCe * this.sinb1 + y2 * sCe * this.cosb1 / rho;
        q = this.qp * ab;
        y2 = rho * this.cosb1 * cCe - y2 * this.sinb1 * sCe;
      } else {
        ab = y2 * sCe / rho;
        q = this.qp * ab;
        y2 = rho * cCe;
      }
    } else if (this.mode === this.N_POLE || this.mode === this.S_POLE) {
      if (this.mode === this.N_POLE) {
        y2 = -y2;
      }
      q = x * x + y2 * y2;
      if (!q) {
        p2.x = this.long0;
        p2.y = this.lat0;
        return p2;
      }
      ab = 1 - q / this.qp;
      if (this.mode === this.S_POLE) {
        ab = -ab;
      }
    }
    lam = Math.atan2(x, y2);
    phi = authlat(Math.asin(ab), this.apa);
  }
  p2.x = adjust_lon_default(this.long0 + lam, this.over);
  p2.y = phi;
  return p2;
}
var names16 = ["Lambert Azimuthal Equal Area", "Lambert_Azimuthal_Equal_Area", "laea"];
var laea_default = {
  init: init15,
  forward: forward13,
  inverse: inverse13,
  names: names16,
  S_POLE,
  N_POLE,
  EQUIT,
  OBLIQ
};

// node_modules/proj4/lib/common/asinz.js
function asinz_default(x) {
  if (Math.abs(x) > 1) {
    x = x > 1 ? 1 : -1;
  }
  return Math.asin(x);
}

// node_modules/proj4/lib/projections/aea.js
function init16() {
  if (Math.abs(this.lat1 + this.lat2) < EPSLN) {
    return;
  }
  this.temp = this.b / this.a;
  this.es = 1 - Math.pow(this.temp, 2);
  this.e3 = Math.sqrt(this.es);
  this.sin_po = Math.sin(this.lat1);
  this.cos_po = Math.cos(this.lat1);
  this.t1 = this.sin_po;
  this.con = this.sin_po;
  this.ms1 = msfnz_default(this.e3, this.sin_po, this.cos_po);
  this.qs1 = qsfnz_default(this.e3, this.sin_po);
  this.sin_po = Math.sin(this.lat2);
  this.cos_po = Math.cos(this.lat2);
  this.t2 = this.sin_po;
  this.ms2 = msfnz_default(this.e3, this.sin_po, this.cos_po);
  this.qs2 = qsfnz_default(this.e3, this.sin_po);
  this.sin_po = Math.sin(this.lat0);
  this.cos_po = Math.cos(this.lat0);
  this.t3 = this.sin_po;
  this.qs0 = qsfnz_default(this.e3, this.sin_po);
  if (Math.abs(this.lat1 - this.lat2) > EPSLN) {
    this.ns0 = (this.ms1 * this.ms1 - this.ms2 * this.ms2) / (this.qs2 - this.qs1);
  } else {
    this.ns0 = this.con;
  }
  this.c = this.ms1 * this.ms1 + this.ns0 * this.qs1;
  this.rh = this.a * Math.sqrt(this.c - this.ns0 * this.qs0) / this.ns0;
}
function forward14(p2) {
  var lon = p2.x;
  var lat = p2.y;
  this.sin_phi = Math.sin(lat);
  this.cos_phi = Math.cos(lat);
  var qs = qsfnz_default(this.e3, this.sin_phi);
  var rh1 = this.a * Math.sqrt(this.c - this.ns0 * qs) / this.ns0;
  var theta = this.ns0 * adjust_lon_default(lon - this.long0, this.over);
  var x = rh1 * Math.sin(theta) + this.x0;
  var y2 = this.rh - rh1 * Math.cos(theta) + this.y0;
  p2.x = x;
  p2.y = y2;
  return p2;
}
function inverse14(p2) {
  var rh1, qs, con, theta, lon, lat;
  p2.x -= this.x0;
  p2.y = this.rh - p2.y + this.y0;
  if (this.ns0 >= 0) {
    rh1 = Math.sqrt(p2.x * p2.x + p2.y * p2.y);
    con = 1;
  } else {
    rh1 = -Math.sqrt(p2.x * p2.x + p2.y * p2.y);
    con = -1;
  }
  theta = 0;
  if (rh1 !== 0) {
    theta = Math.atan2(con * p2.x, con * p2.y);
  }
  con = rh1 * this.ns0 / this.a;
  if (this.sphere) {
    lat = Math.asin((this.c - con * con) / (2 * this.ns0));
  } else {
    qs = (this.c - con * con) / this.ns0;
    lat = this.phi1z(this.e3, qs);
  }
  lon = adjust_lon_default(theta / this.ns0 + this.long0, this.over);
  p2.x = lon;
  p2.y = lat;
  return p2;
}
function phi1z(eccent, qs) {
  var sinphi, cosphi, con, com, dphi;
  var phi = asinz_default(0.5 * qs);
  if (eccent < EPSLN) {
    return phi;
  }
  var eccnts = eccent * eccent;
  for (var i2 = 1; i2 <= 25; i2++) {
    sinphi = Math.sin(phi);
    cosphi = Math.cos(phi);
    con = eccent * sinphi;
    com = 1 - con * con;
    dphi = 0.5 * com * com / cosphi * (qs / (1 - eccnts) - sinphi / com + 0.5 / eccent * Math.log((1 - con) / (1 + con)));
    phi = phi + dphi;
    if (Math.abs(dphi) <= 1e-7) {
      return phi;
    }
  }
  return null;
}
var names17 = ["Albers_Conic_Equal_Area", "Albers_Equal_Area", "Albers", "aea"];
var aea_default = {
  init: init16,
  forward: forward14,
  inverse: inverse14,
  names: names17,
  phi1z
};

// node_modules/proj4/lib/projections/gnom.js
function init17() {
  this.sin_p14 = Math.sin(this.lat0);
  this.cos_p14 = Math.cos(this.lat0);
  this.infinity_dist = 1e3 * this.a;
  this.rc = 1;
}
function forward15(p2) {
  var sinphi, cosphi;
  var dlon;
  var coslon;
  var ksp;
  var g2;
  var x, y2;
  var lon = p2.x;
  var lat = p2.y;
  dlon = adjust_lon_default(lon - this.long0, this.over);
  sinphi = Math.sin(lat);
  cosphi = Math.cos(lat);
  coslon = Math.cos(dlon);
  g2 = this.sin_p14 * sinphi + this.cos_p14 * cosphi * coslon;
  ksp = 1;
  if (g2 > 0 || Math.abs(g2) <= EPSLN) {
    x = this.x0 + this.a * ksp * cosphi * Math.sin(dlon) / g2;
    y2 = this.y0 + this.a * ksp * (this.cos_p14 * sinphi - this.sin_p14 * cosphi * coslon) / g2;
  } else {
    x = this.x0 + this.infinity_dist * cosphi * Math.sin(dlon);
    y2 = this.y0 + this.infinity_dist * (this.cos_p14 * sinphi - this.sin_p14 * cosphi * coslon);
  }
  p2.x = x;
  p2.y = y2;
  return p2;
}
function inverse15(p2) {
  var rh;
  var sinc, cosc;
  var c2;
  var lon, lat;
  p2.x = (p2.x - this.x0) / this.a;
  p2.y = (p2.y - this.y0) / this.a;
  p2.x /= this.k0;
  p2.y /= this.k0;
  if (rh = Math.sqrt(p2.x * p2.x + p2.y * p2.y)) {
    c2 = Math.atan2(rh, this.rc);
    sinc = Math.sin(c2);
    cosc = Math.cos(c2);
    lat = asinz_default(cosc * this.sin_p14 + p2.y * sinc * this.cos_p14 / rh);
    lon = Math.atan2(p2.x * sinc, rh * this.cos_p14 * cosc - p2.y * this.sin_p14 * sinc);
    lon = adjust_lon_default(this.long0 + lon, this.over);
  } else {
    lat = this.phic0;
    lon = 0;
  }
  p2.x = lon;
  p2.y = lat;
  return p2;
}
var names18 = ["gnom"];
var gnom_default = {
  init: init17,
  forward: forward15,
  inverse: inverse15,
  names: names18
};

// node_modules/proj4/lib/common/iqsfnz.js
function iqsfnz_default(eccent, q) {
  var temp = 1 - (1 - eccent * eccent) / (2 * eccent) * Math.log((1 - eccent) / (1 + eccent));
  if (Math.abs(Math.abs(q) - temp) < 1e-6) {
    if (q < 0) {
      return -1 * HALF_PI;
    } else {
      return HALF_PI;
    }
  }
  var phi = Math.asin(0.5 * q);
  var dphi;
  var sin_phi;
  var cos_phi;
  var con;
  for (var i2 = 0; i2 < 30; i2++) {
    sin_phi = Math.sin(phi);
    cos_phi = Math.cos(phi);
    con = eccent * sin_phi;
    dphi = Math.pow(1 - con * con, 2) / (2 * cos_phi) * (q / (1 - eccent * eccent) - sin_phi / (1 - con * con) + 0.5 / eccent * Math.log((1 - con) / (1 + con)));
    phi += dphi;
    if (Math.abs(dphi) <= 1e-10) {
      return phi;
    }
  }
  return NaN;
}

// node_modules/proj4/lib/projections/cea.js
function init18() {
  if (!this.sphere) {
    this.k0 = msfnz_default(this.e, Math.sin(this.lat_ts), Math.cos(this.lat_ts));
  }
}
function forward16(p2) {
  var lon = p2.x;
  var lat = p2.y;
  var x, y2;
  var dlon = adjust_lon_default(lon - this.long0, this.over);
  if (this.sphere) {
    x = this.x0 + this.a * dlon * Math.cos(this.lat_ts);
    y2 = this.y0 + this.a * Math.sin(lat) / Math.cos(this.lat_ts);
  } else {
    var qs = qsfnz_default(this.e, Math.sin(lat));
    x = this.x0 + this.a * this.k0 * dlon;
    y2 = this.y0 + this.a * qs * 0.5 / this.k0;
  }
  p2.x = x;
  p2.y = y2;
  return p2;
}
function inverse16(p2) {
  p2.x -= this.x0;
  p2.y -= this.y0;
  var lon, lat;
  if (this.sphere) {
    lon = adjust_lon_default(this.long0 + p2.x / this.a / Math.cos(this.lat_ts), this.over);
    lat = Math.asin(p2.y / this.a * Math.cos(this.lat_ts));
  } else {
    lat = iqsfnz_default(this.e, 2 * p2.y * this.k0 / this.a);
    lon = adjust_lon_default(this.long0 + p2.x / (this.a * this.k0), this.over);
  }
  p2.x = lon;
  p2.y = lat;
  return p2;
}
var names19 = ["cea"];
var cea_default = {
  init: init18,
  forward: forward16,
  inverse: inverse16,
  names: names19
};

// node_modules/proj4/lib/projections/labrd.js
function init19() {
  if (!this.lat0) {
    throw new Error("Invalid value for lat_0: lat_0 should be different from 0");
  }
  if (!this.k0) {
    this.k0 = 1;
  }
  var az = this.alpha !== void 0 ? this.alpha : (parseFloat(this.azi) || 0) * D2R;
  var sinp = Math.sin(this.lat0);
  var t2 = 1 - this.es * sinp * sinp;
  var N = 1 / Math.sqrt(t2);
  var R = (1 - this.es) * N / t2;
  this.kRg = this.k0 * Math.sqrt(N * R);
  this.p0s = Math.atan(Math.sqrt(R / N) * Math.tan(this.lat0));
  this.A = sinp / Math.sin(this.p0s);
  t2 = this.e * sinp;
  this.C = 0.5 * this.e * this.A * Math.log((1 + t2) / (1 - t2)) - this.A * Math.log(Math.tan(FORTPI + 0.5 * this.lat0)) + Math.log(Math.tan(FORTPI + 0.5 * this.p0s));
  t2 = az + az;
  this.Cb = 1 / (12 * this.kRg * this.kRg);
  this.Ca = (1 - Math.cos(t2)) * this.Cb;
  this.Cb *= Math.sin(t2);
  this.Cc = 3 * (this.Ca * this.Ca - this.Cb * this.Cb);
  this.Cd = 6 * this.Ca * this.Cb;
}
function forward17(p2) {
  var lam = adjust_lon_default(p2.x - this.long0, this.over);
  var phi = p2.y;
  var V1 = this.A * Math.log(Math.tan(FORTPI + 0.5 * phi));
  var t2 = this.e * Math.sin(phi);
  var V2 = 0.5 * this.e * this.A * Math.log((1 + t2) / (1 - t2));
  var ps = 2 * (Math.atan(Math.exp(V1 - V2 + this.C)) - FORTPI);
  var I1 = ps - this.p0s;
  var cosps = Math.cos(ps);
  var cosps2 = cosps * cosps;
  var sinps = Math.sin(ps);
  var sinps2 = sinps * sinps;
  var I4 = this.A * cosps;
  var I2 = 0.5 * this.A * I4 * sinps;
  var I3 = I2 * this.A * this.A * (5 * cosps2 - sinps2) / 12;
  var I6 = I4 * this.A * this.A;
  var I5 = I6 * (cosps2 - sinps2) / 6;
  I6 *= this.A * this.A * (5 * cosps2 * cosps2 + sinps2 * (sinps2 - 18 * cosps2)) / 120;
  t2 = lam * lam;
  var x = this.kRg * lam * (I4 + t2 * (I5 + t2 * I6));
  var y2 = this.kRg * (I1 + t2 * (I2 + t2 * I3));
  var x2 = x * x;
  var y22 = y2 * y2;
  V1 = 3 * x * y22 - x * x2;
  V2 = y2 * y22 - 3 * x2 * y2;
  x += this.Ca * V1 + this.Cb * V2;
  y2 += this.Ca * V2 - this.Cb * V1;
  p2.x = this.a * x + this.x0;
  p2.y = this.a * y2 + this.y0;
  return p2;
}
function inverse17(p2) {
  var x = (p2.x - this.x0) / this.a;
  var y2 = (p2.y - this.y0) / this.a;
  var x2 = x * x;
  var y22 = y2 * y2;
  var V1 = 3 * x * y22 - x * x2;
  var V2 = y2 * y22 - 3 * x2 * y2;
  var V3 = x * (5 * y22 * y22 + x2 * (-10 * y22 + x2));
  var V4 = y2 * (5 * x2 * x2 + y22 * (-10 * x2 + y22));
  x += -this.Ca * V1 - this.Cb * V2 + this.Cc * V3 + this.Cd * V4;
  y2 += this.Cb * V1 - this.Ca * V2 - this.Cd * V3 + this.Cc * V4;
  var ps = this.p0s + y2 / this.kRg;
  var pe = ps + this.lat0 - this.p0s;
  var t2, tpe;
  for (var i2 = 20; i2; --i2) {
    V1 = this.A * Math.log(Math.tan(FORTPI + 0.5 * pe));
    tpe = this.e * Math.sin(pe);
    V2 = 0.5 * this.e * this.A * Math.log((1 + tpe) / (1 - tpe));
    t2 = ps - 2 * (Math.atan(Math.exp(V1 - V2 + this.C)) - FORTPI);
    pe += t2;
    if (Math.abs(t2) < EPSLN) {
      break;
    }
  }
  t2 = this.e * Math.sin(pe);
  t2 = 1 - t2 * t2;
  var Re = (1 - this.es) / (t2 * Math.sqrt(t2));
  t2 = Math.tan(ps);
  var t22 = t2 * t2;
  var s2 = this.kRg * this.kRg;
  var d2 = Re * this.k0 * this.kRg;
  var I7 = t2 / (2 * d2);
  var I8 = t2 * (5 + 3 * t22) / (24 * d2 * s2);
  d2 = Math.cos(ps) * this.kRg * this.A;
  var I9 = 1 / d2;
  d2 *= s2;
  var I10 = (1 + 2 * t22) / (6 * d2);
  var I11 = (5 + t22 * (28 + 24 * t22)) / (120 * d2 * s2);
  x2 = x * x;
  p2.x = adjust_lon_default(x * (I9 + x2 * (-I10 + x2 * I11)) + this.long0, this.over);
  p2.y = pe + x2 * (-I7 + I8 * x2);
  return p2;
}
var names20 = ["Laborde_Oblique_Mercator", "labrd"];
var labrd_default = {
  init: init19,
  forward: forward17,
  inverse: inverse17,
  names: names20
};

// node_modules/proj4/lib/projections/eqc.js
function init20() {
  this.lat_ts = this.lat_ts || 0;
  this.title = this.title || "Equidistant Cylindrical (Plate Carre)";
  this.rc = Math.cos(this.lat_ts);
  if (this.es) {
    var sinphi1 = Math.sin(this.lat_ts);
    var nu1 = 1 / Math.sqrt(1 - this.es * sinphi1 * sinphi1);
    this.rc *= nu1;
    this.en = pj_enfn_default(this.es);
    this.ml0 = pj_mlfn_default(this.lat0, Math.sin(this.lat0), Math.cos(this.lat0), this.en);
  }
}
function forward18(p2) {
  var lon = p2.x;
  var lat = p2.y;
  var dlon = adjust_lon_default(lon - this.long0, this.over);
  p2.x = this.x0 + this.a * dlon * this.rc;
  if (this.es) {
    p2.y = this.y0 + this.a * (pj_mlfn_default(lat, Math.sin(lat), Math.cos(lat), this.en) - this.ml0);
  } else {
    p2.y = this.y0 + this.a * (lat - this.lat0);
  }
  return p2;
}
function inverse18(p2) {
  var x = p2.x;
  var y2 = p2.y;
  p2.x = adjust_lon_default(this.long0 + (x - this.x0) / (this.a * this.rc), this.over);
  if (this.es) {
    p2.y = pj_inv_mlfn_default((y2 - this.y0) / this.a + this.ml0, this.es, this.en);
  } else {
    p2.y = this.lat0 + (y2 - this.y0) / this.a;
  }
  return p2;
}
var names21 = ["Equirectangular", "Equidistant_Cylindrical", "Equidistant_Cylindrical_Spherical", "Equidistant_Cylindrical_Ellipsoidal", "Plate_Carree", "eqc"];
var eqc_default = {
  init: init20,
  forward: forward18,
  inverse: inverse18,
  names: names21
};

// node_modules/proj4/lib/common/e0fn.js
function e0fn_default(x) {
  return 1 - 0.25 * x * (1 + x / 16 * (3 + 1.25 * x));
}

// node_modules/proj4/lib/common/e1fn.js
function e1fn_default(x) {
  return 0.375 * x * (1 + 0.25 * x * (1 + 0.46875 * x));
}

// node_modules/proj4/lib/common/e2fn.js
function e2fn_default(x) {
  return 0.05859375 * x * x * (1 + 0.75 * x);
}

// node_modules/proj4/lib/common/e3fn.js
function e3fn_default(x) {
  return x * x * x * (35 / 3072);
}

// node_modules/proj4/lib/common/mlfn.js
function mlfn_default(e0, e1, e2, e3, phi) {
  return e0 * phi - e1 * Math.sin(2 * phi) + e2 * Math.sin(4 * phi) - e3 * Math.sin(6 * phi);
}

// node_modules/proj4/lib/common/gN.js
function gN_default(a2, e2, sinphi) {
  var temp = e2 * sinphi;
  return a2 / Math.sqrt(1 - temp * temp);
}

// node_modules/proj4/lib/projections/poly.js
var MAX_ITER3 = 20;
function init21() {
  this.temp = this.b / this.a;
  this.es = 1 - Math.pow(this.temp, 2);
  this.e = Math.sqrt(this.es);
  this.e0 = e0fn_default(this.es);
  this.e1 = e1fn_default(this.es);
  this.e2 = e2fn_default(this.es);
  this.e3 = e3fn_default(this.es);
  this.ml0 = this.a * mlfn_default(this.e0, this.e1, this.e2, this.e3, this.lat0);
}
function forward19(p2) {
  var lon = p2.x;
  var lat = p2.y;
  var x, y2, el;
  var dlon = adjust_lon_default(lon - this.long0, this.over);
  el = dlon * Math.sin(lat);
  if (this.sphere) {
    if (Math.abs(lat) <= EPSLN) {
      x = this.a * dlon;
      y2 = -1 * this.a * this.lat0;
    } else {
      x = this.a * Math.sin(el) / Math.tan(lat);
      y2 = this.a * (adjust_lat_default(lat - this.lat0) + (1 - Math.cos(el)) / Math.tan(lat));
    }
  } else {
    if (Math.abs(lat) <= EPSLN) {
      x = this.a * dlon;
      y2 = -1 * this.ml0;
    } else {
      var nl = gN_default(this.a, this.e, Math.sin(lat)) / Math.tan(lat);
      x = nl * Math.sin(el);
      y2 = this.a * mlfn_default(this.e0, this.e1, this.e2, this.e3, lat) - this.ml0 + nl * (1 - Math.cos(el));
    }
  }
  p2.x = x + this.x0;
  p2.y = y2 + this.y0;
  return p2;
}
function inverse19(p2) {
  var lon, lat, x, y2, i2;
  var al, bl;
  var phi, dphi;
  x = p2.x - this.x0;
  y2 = p2.y - this.y0;
  if (this.sphere) {
    if (Math.abs(y2 + this.a * this.lat0) <= EPSLN) {
      lon = adjust_lon_default(x / this.a + this.long0, this.over);
      lat = 0;
    } else {
      al = this.lat0 + y2 / this.a;
      bl = x * x / this.a / this.a + al * al;
      phi = al;
      var tanphi;
      for (i2 = MAX_ITER3; i2; --i2) {
        tanphi = Math.tan(phi);
        dphi = -1 * (al * (phi * tanphi + 1) - phi - 0.5 * (phi * phi + bl) * tanphi) / ((phi - al) / tanphi - 1);
        phi += dphi;
        if (Math.abs(dphi) <= EPSLN) {
          lat = phi;
          break;
        }
      }
      lon = adjust_lon_default(this.long0 + Math.asin(x * Math.tan(phi) / this.a) / Math.sin(lat), this.over);
    }
  } else {
    if (Math.abs(y2 + this.ml0) <= EPSLN) {
      lat = 0;
      lon = adjust_lon_default(this.long0 + x / this.a, this.over);
    } else {
      al = (this.ml0 + y2) / this.a;
      bl = x * x / this.a / this.a + al * al;
      phi = al;
      var cl, mln, mlnp, ma;
      var con;
      for (i2 = MAX_ITER3; i2; --i2) {
        con = this.e * Math.sin(phi);
        cl = Math.sqrt(1 - con * con) * Math.tan(phi);
        mln = this.a * mlfn_default(this.e0, this.e1, this.e2, this.e3, phi);
        mlnp = this.e0 - 2 * this.e1 * Math.cos(2 * phi) + 4 * this.e2 * Math.cos(4 * phi) - 6 * this.e3 * Math.cos(6 * phi);
        ma = mln / this.a;
        dphi = (al * (cl * ma + 1) - ma - 0.5 * cl * (ma * ma + bl)) / (this.es * Math.sin(2 * phi) * (ma * ma + bl - 2 * al * ma) / (4 * cl) + (al - ma) * (cl * mlnp - 2 / Math.sin(2 * phi)) - mlnp);
        phi -= dphi;
        if (Math.abs(dphi) <= EPSLN) {
          lat = phi;
          break;
        }
      }
      cl = Math.sqrt(1 - this.es * Math.pow(Math.sin(lat), 2)) * Math.tan(lat);
      lon = adjust_lon_default(this.long0 + Math.asin(x * cl / this.a) / Math.sin(lat), this.over);
    }
  }
  p2.x = lon;
  p2.y = lat;
  return p2;
}
var names22 = ["Polyconic", "American_Polyconic", "poly"];
var poly_default = {
  init: init21,
  forward: forward19,
  inverse: inverse19,
  names: names22
};

// node_modules/proj4/lib/projections/nzmg.js
var iterations = 1;
function init22() {
  this.A = [];
  this.A[1] = 0.6399175073;
  this.A[2] = -0.1358797613;
  this.A[3] = 0.063294409;
  this.A[4] = -0.02526853;
  this.A[5] = 0.0117879;
  this.A[6] = -55161e-7;
  this.A[7] = 26906e-7;
  this.A[8] = -1333e-6;
  this.A[9] = 67e-5;
  this.A[10] = -34e-5;
  this.B_re = [];
  this.B_im = [];
  this.B_re[1] = 0.7557853228;
  this.B_im[1] = 0;
  this.B_re[2] = 0.249204646;
  this.B_im[2] = 3371507e-9;
  this.B_re[3] = -1541739e-9;
  this.B_im[3] = 0.04105856;
  this.B_re[4] = -0.10162907;
  this.B_im[4] = 0.01727609;
  this.B_re[5] = -0.26623489;
  this.B_im[5] = -0.36249218;
  this.B_re[6] = -0.6870983;
  this.B_im[6] = -1.1651967;
  this.C_re = [];
  this.C_im = [];
  this.C_re[1] = 1.3231270439;
  this.C_im[1] = 0;
  this.C_re[2] = -0.577245789;
  this.C_im[2] = -7809598e-9;
  this.C_re[3] = 0.508307513;
  this.C_im[3] = -0.112208952;
  this.C_re[4] = -0.15094762;
  this.C_im[4] = 0.18200602;
  this.C_re[5] = 1.01418179;
  this.C_im[5] = 1.64497696;
  this.C_re[6] = 1.9660549;
  this.C_im[6] = 2.5127645;
  this.D = [];
  this.D[1] = 1.5627014243;
  this.D[2] = 0.5185406398;
  this.D[3] = -0.03333098;
  this.D[4] = -0.1052906;
  this.D[5] = -0.0368594;
  this.D[6] = 7317e-6;
  this.D[7] = 0.0122;
  this.D[8] = 394e-5;
  this.D[9] = -13e-4;
}
function forward20(p2) {
  var n2;
  var lon = p2.x;
  var lat = p2.y;
  var delta_lat = lat - this.lat0;
  var delta_lon = lon - this.long0;
  var d_phi = delta_lat / SEC_TO_RAD * 1e-5;
  var d_lambda = delta_lon;
  var d_phi_n = 1;
  var d_psi = 0;
  for (n2 = 1; n2 <= 10; n2++) {
    d_phi_n = d_phi_n * d_phi;
    d_psi = d_psi + this.A[n2] * d_phi_n;
  }
  var th_re = d_psi;
  var th_im = d_lambda;
  var th_n_re = 1;
  var th_n_im = 0;
  var th_n_re1;
  var th_n_im1;
  var z_re = 0;
  var z_im = 0;
  for (n2 = 1; n2 <= 6; n2++) {
    th_n_re1 = th_n_re * th_re - th_n_im * th_im;
    th_n_im1 = th_n_im * th_re + th_n_re * th_im;
    th_n_re = th_n_re1;
    th_n_im = th_n_im1;
    z_re = z_re + this.B_re[n2] * th_n_re - this.B_im[n2] * th_n_im;
    z_im = z_im + this.B_im[n2] * th_n_re + this.B_re[n2] * th_n_im;
  }
  p2.x = z_im * this.a + this.x0;
  p2.y = z_re * this.a + this.y0;
  return p2;
}
function inverse20(p2) {
  var n2;
  var x = p2.x;
  var y2 = p2.y;
  var delta_x = x - this.x0;
  var delta_y = y2 - this.y0;
  var z_re = delta_y / this.a;
  var z_im = delta_x / this.a;
  var z_n_re = 1;
  var z_n_im = 0;
  var z_n_re1;
  var z_n_im1;
  var th_re = 0;
  var th_im = 0;
  for (n2 = 1; n2 <= 6; n2++) {
    z_n_re1 = z_n_re * z_re - z_n_im * z_im;
    z_n_im1 = z_n_im * z_re + z_n_re * z_im;
    z_n_re = z_n_re1;
    z_n_im = z_n_im1;
    th_re = th_re + this.C_re[n2] * z_n_re - this.C_im[n2] * z_n_im;
    th_im = th_im + this.C_im[n2] * z_n_re + this.C_re[n2] * z_n_im;
  }
  for (var i2 = 0; i2 < this.iterations; i2++) {
    var th_n_re = th_re;
    var th_n_im = th_im;
    var th_n_re1;
    var th_n_im1;
    var num_re = z_re;
    var num_im = z_im;
    for (n2 = 2; n2 <= 6; n2++) {
      th_n_re1 = th_n_re * th_re - th_n_im * th_im;
      th_n_im1 = th_n_im * th_re + th_n_re * th_im;
      th_n_re = th_n_re1;
      th_n_im = th_n_im1;
      num_re = num_re + (n2 - 1) * (this.B_re[n2] * th_n_re - this.B_im[n2] * th_n_im);
      num_im = num_im + (n2 - 1) * (this.B_im[n2] * th_n_re + this.B_re[n2] * th_n_im);
    }
    th_n_re = 1;
    th_n_im = 0;
    var den_re = this.B_re[1];
    var den_im = this.B_im[1];
    for (n2 = 2; n2 <= 6; n2++) {
      th_n_re1 = th_n_re * th_re - th_n_im * th_im;
      th_n_im1 = th_n_im * th_re + th_n_re * th_im;
      th_n_re = th_n_re1;
      th_n_im = th_n_im1;
      den_re = den_re + n2 * (this.B_re[n2] * th_n_re - this.B_im[n2] * th_n_im);
      den_im = den_im + n2 * (this.B_im[n2] * th_n_re + this.B_re[n2] * th_n_im);
    }
    var den2 = den_re * den_re + den_im * den_im;
    th_re = (num_re * den_re + num_im * den_im) / den2;
    th_im = (num_im * den_re - num_re * den_im) / den2;
  }
  var d_psi = th_re;
  var d_lambda = th_im;
  var d_psi_n = 1;
  var d_phi = 0;
  for (n2 = 1; n2 <= 9; n2++) {
    d_psi_n = d_psi_n * d_psi;
    d_phi = d_phi + this.D[n2] * d_psi_n;
  }
  var lat = this.lat0 + d_phi * SEC_TO_RAD * 1e5;
  var lon = this.long0 + d_lambda;
  p2.x = lon;
  p2.y = lat;
  return p2;
}
var names23 = ["New_Zealand_Map_Grid", "nzmg"];
var nzmg_default = {
  init: init22,
  forward: forward20,
  inverse: inverse20,
  names: names23,
  iterations
};

// node_modules/proj4/lib/projections/mill.js
function init23() {
}
function forward21(p2) {
  var lon = p2.x;
  var lat = p2.y;
  var dlon = adjust_lon_default(lon - this.long0, this.over);
  var x = this.x0 + this.a * dlon;
  var y2 = this.y0 + this.a * Math.log(Math.tan(Math.PI / 4 + lat / 2.5)) * 1.25;
  p2.x = x;
  p2.y = y2;
  return p2;
}
function inverse21(p2) {
  p2.x -= this.x0;
  p2.y -= this.y0;
  var lon = adjust_lon_default(this.long0 + p2.x / this.a, this.over);
  var lat = 2.5 * (Math.atan(Math.exp(0.8 * p2.y / this.a)) - Math.PI / 4);
  p2.x = lon;
  p2.y = lat;
  return p2;
}
var names24 = ["Miller_Cylindrical", "mill"];
var mill_default = {
  init: init23,
  forward: forward21,
  inverse: inverse21,
  names: names24
};

// node_modules/proj4/lib/projections/sinu.js
var MAX_ITER4 = 20;
function init24() {
  if (!this.sphere) {
    this.en = pj_enfn_default(this.es);
  } else {
    this.n = 1;
    this.m = 0;
    this.es = 0;
    this.C_y = Math.sqrt((this.m + 1) / this.n);
    this.C_x = this.C_y / (this.m + 1);
  }
}
function forward22(p2) {
  var x, y2;
  var lon = p2.x;
  var lat = p2.y;
  lon = adjust_lon_default(lon - this.long0, this.over);
  if (this.sphere) {
    if (!this.m) {
      lat = this.n !== 1 ? Math.asin(this.n * Math.sin(lat)) : lat;
    } else {
      var k = this.n * Math.sin(lat);
      for (var i2 = MAX_ITER4; i2; --i2) {
        var V2 = (this.m * lat + Math.sin(lat) - k) / (this.m + Math.cos(lat));
        lat -= V2;
        if (Math.abs(V2) < EPSLN) {
          break;
        }
      }
    }
    x = this.a * this.C_x * lon * (this.m + Math.cos(lat));
    y2 = this.a * this.C_y * lat;
  } else {
    var s2 = Math.sin(lat);
    var c2 = Math.cos(lat);
    y2 = this.a * pj_mlfn_default(lat, s2, c2, this.en);
    x = this.a * lon * c2 / Math.sqrt(1 - this.es * s2 * s2);
  }
  p2.x = x;
  p2.y = y2;
  return p2;
}
function inverse22(p2) {
  var lat, temp, lon, s2;
  p2.x -= this.x0;
  lon = p2.x / this.a;
  p2.y -= this.y0;
  lat = p2.y / this.a;
  if (this.sphere) {
    lat /= this.C_y;
    if (Math.abs(lat) > HALF_PI) {
      lat = sign_default(lat) * HALF_PI;
    }
    lon = lon / (this.C_x * (this.m + Math.cos(lat)));
    if (this.m) {
      lat = asinz_default((this.m * lat + Math.sin(lat)) / this.n);
    } else if (this.n !== 1) {
      lat = asinz_default(Math.sin(lat) / this.n);
    }
    if (!this.over && Math.abs(lon) > Math.PI) {
      lon = sign_default(lon) * Math.PI;
    }
    lon = adjust_lon_default(lon + this.long0, this.over);
  } else {
    lat = pj_inv_mlfn_default(p2.y / this.a, this.es, this.en);
    if (Math.abs(lat) > HALF_PI) {
      lat = sign_default(lat) * HALF_PI;
    }
    s2 = Math.abs(lat);
    if (s2 < HALF_PI) {
      s2 = Math.sin(lat);
      temp = p2.x * Math.sqrt(1 - this.es * s2 * s2) / (this.a * Math.cos(lat));
      if (!this.over && Math.abs(temp) > Math.PI) {
        temp = sign_default(temp) * Math.PI;
      }
      lon = adjust_lon_default(this.long0 + temp, this.over);
    } else {
      lon = this.long0;
    }
  }
  p2.x = lon;
  p2.y = lat;
  return p2;
}
var names25 = ["Sinusoidal", "sinu"];
var sinu_default = {
  init: init24,
  forward: forward22,
  inverse: inverse22,
  names: names25
};

// node_modules/proj4/lib/projections/eck6.js
function init25() {
  this.sphere = true;
  this.b = this.a;
  this.m = 1;
  this.n = 2.5707963267948966;
  this.es = 0;
  this.C_y = Math.sqrt((this.m + 1) / this.n);
  this.C_x = this.C_y / (this.m + 1);
}
var forward23 = forward22;
var inverse23 = inverse22;
var names26 = ["Eckert_VI", "eck6"];
var eck6_default = {
  init: init25,
  forward: forward23,
  inverse: inverse23,
  names: names26
};

// node_modules/proj4/lib/projections/moll.js
function init26() {
}
function forward24(p2) {
  var lon = p2.x;
  var lat = p2.y;
  var delta_lon = adjust_lon_default(lon - this.long0, this.over);
  var theta = lat;
  var con = Math.PI * Math.sin(lat);
  while (true) {
    var delta_theta = -(theta + Math.sin(theta) - con) / (1 + Math.cos(theta));
    theta += delta_theta;
    if (Math.abs(delta_theta) < EPSLN) {
      break;
    }
  }
  theta /= 2;
  if (Math.PI / 2 - Math.abs(lat) < EPSLN) {
    delta_lon = 0;
  }
  var x = 0.900316316158 * this.a * delta_lon * Math.cos(theta) + this.x0;
  var y2 = 1.4142135623731 * this.a * Math.sin(theta) + this.y0;
  p2.x = x;
  p2.y = y2;
  return p2;
}
function inverse24(p2) {
  var theta;
  var arg;
  p2.x -= this.x0;
  p2.y -= this.y0;
  arg = p2.y / (1.4142135623731 * this.a);
  if (Math.abs(arg) > 0.999999999999) {
    arg = sign_default(arg) * 0.999999999999;
  }
  theta = Math.asin(arg);
  var delta_lon = p2.x / (0.900316316158 * this.a * Math.cos(theta));
  if (!this.over && Math.abs(delta_lon) > Math.PI) {
    delta_lon = sign_default(delta_lon) * Math.PI;
  }
  var lon = adjust_lon_default(this.long0 + delta_lon, this.over);
  arg = (2 * theta + Math.sin(2 * theta)) / Math.PI;
  if (Math.abs(arg) > 1) {
    arg = 1;
  }
  var lat = Math.asin(arg);
  p2.x = lon;
  p2.y = lat;
  return p2;
}
var names27 = ["Mollweide", "moll"];
var moll_default = {
  init: init26,
  forward: forward24,
  inverse: inverse24,
  names: names27
};

// node_modules/proj4/lib/common/imlfn.js
function imlfn_default(ml, e0, e1, e2, e3) {
  var phi;
  var dphi;
  phi = ml / e0;
  for (var i2 = 0; i2 < 15; i2++) {
    dphi = (ml - (e0 * phi - e1 * Math.sin(2 * phi) + e2 * Math.sin(4 * phi) - e3 * Math.sin(6 * phi))) / (e0 - 2 * e1 * Math.cos(2 * phi) + 4 * e2 * Math.cos(4 * phi) - 6 * e3 * Math.cos(6 * phi));
    phi += dphi;
    if (Math.abs(dphi) <= 1e-10) {
      return phi;
    }
  }
  return NaN;
}

// node_modules/proj4/lib/projections/eqdc.js
function init27() {
  if (Math.abs(this.lat1 + this.lat2) < EPSLN) {
    return;
  }
  this.lat2 = this.lat2 || this.lat1;
  this.temp = this.b / this.a;
  this.es = 1 - Math.pow(this.temp, 2);
  this.e = Math.sqrt(this.es);
  this.e0 = e0fn_default(this.es);
  this.e1 = e1fn_default(this.es);
  this.e2 = e2fn_default(this.es);
  this.e3 = e3fn_default(this.es);
  this.sin_phi = Math.sin(this.lat1);
  this.cos_phi = Math.cos(this.lat1);
  this.ms1 = msfnz_default(this.e, this.sin_phi, this.cos_phi);
  this.ml1 = mlfn_default(this.e0, this.e1, this.e2, this.e3, this.lat1);
  if (Math.abs(this.lat1 - this.lat2) < EPSLN) {
    this.ns = this.sin_phi;
  } else {
    this.sin_phi = Math.sin(this.lat2);
    this.cos_phi = Math.cos(this.lat2);
    this.ms2 = msfnz_default(this.e, this.sin_phi, this.cos_phi);
    this.ml2 = mlfn_default(this.e0, this.e1, this.e2, this.e3, this.lat2);
    this.ns = (this.ms1 - this.ms2) / (this.ml2 - this.ml1);
  }
  this.g = this.ml1 + this.ms1 / this.ns;
  this.ml0 = mlfn_default(this.e0, this.e1, this.e2, this.e3, this.lat0);
  this.rh = this.a * (this.g - this.ml0);
}
function forward25(p2) {
  var lon = p2.x;
  var lat = p2.y;
  var rh1;
  if (this.sphere) {
    rh1 = this.a * (this.g - lat);
  } else {
    var ml = mlfn_default(this.e0, this.e1, this.e2, this.e3, lat);
    rh1 = this.a * (this.g - ml);
  }
  var theta = this.ns * adjust_lon_default(lon - this.long0, this.over);
  var x = this.x0 + rh1 * Math.sin(theta);
  var y2 = this.y0 + this.rh - rh1 * Math.cos(theta);
  p2.x = x;
  p2.y = y2;
  return p2;
}
function inverse25(p2) {
  p2.x -= this.x0;
  p2.y = this.rh - p2.y + this.y0;
  var con, rh1, lat, lon;
  if (this.ns >= 0) {
    rh1 = Math.sqrt(p2.x * p2.x + p2.y * p2.y);
    con = 1;
  } else {
    rh1 = -Math.sqrt(p2.x * p2.x + p2.y * p2.y);
    con = -1;
  }
  var theta = 0;
  if (rh1 !== 0) {
    theta = Math.atan2(con * p2.x, con * p2.y);
  }
  if (this.sphere) {
    lon = adjust_lon_default(this.long0 + theta / this.ns, this.over);
    lat = adjust_lat_default(this.g - rh1 / this.a);
    p2.x = lon;
    p2.y = lat;
    return p2;
  } else {
    var ml = this.g - rh1 / this.a;
    lat = imlfn_default(ml, this.e0, this.e1, this.e2, this.e3);
    lon = adjust_lon_default(this.long0 + theta / this.ns, this.over);
    p2.x = lon;
    p2.y = lat;
    return p2;
  }
}
var names28 = ["Equidistant_Conic", "eqdc"];
var eqdc_default = {
  init: init27,
  forward: forward25,
  inverse: inverse25,
  names: names28
};

// node_modules/proj4/lib/projections/vandg.js
function init28() {
  this.R = this.a;
}
function forward26(p2) {
  var lon = p2.x;
  var lat = p2.y;
  var dlon = adjust_lon_default(lon - this.long0, this.over);
  var x, y2;
  if (Math.abs(lat) <= EPSLN) {
    x = this.x0 + this.R * dlon;
    y2 = this.y0;
    p2.x = x;
    p2.y = y2;
    return p2;
  }
  var theta = asinz_default(2 * Math.abs(lat / Math.PI));
  if (Math.abs(dlon) <= EPSLN || Math.abs(Math.abs(lat) - HALF_PI) <= EPSLN) {
    x = this.x0;
    if (lat >= 0) {
      y2 = this.y0 + Math.PI * this.R * Math.tan(0.5 * theta);
    } else {
      y2 = this.y0 + Math.PI * this.R * -Math.tan(0.5 * theta);
    }
    p2.x = x;
    p2.y = y2;
    return p2;
  }
  var al = 0.5 * Math.abs(Math.PI / dlon - dlon / Math.PI);
  var asq = al * al;
  var sinth = Math.sin(theta);
  var costh = Math.cos(theta);
  var g2 = costh / (sinth + costh - 1);
  var gsq = g2 * g2;
  var m2 = g2 * (2 / sinth - 1);
  var msq = m2 * m2;
  var con = Math.PI * this.R * (al * (g2 - msq) + Math.sqrt(asq * (g2 - msq) * (g2 - msq) - (msq + asq) * (gsq - msq))) / (msq + asq);
  if (dlon < 0) {
    con = -con;
  }
  x = this.x0 + con;
  var q = asq + g2;
  con = Math.PI * this.R * (m2 * q - al * Math.sqrt((msq + asq) * (asq + 1) - q * q)) / (msq + asq);
  if (lat >= 0) {
    y2 = this.y0 + con;
  } else {
    y2 = this.y0 - con;
  }
  p2.x = x;
  p2.y = y2;
  return p2;
}
function inverse26(p2) {
  var lon, lat;
  var xx, yy, xys, c1, c2, c3;
  var a1;
  var m1;
  var con;
  var th1;
  var d2;
  p2.x -= this.x0;
  p2.y -= this.y0;
  con = Math.PI * this.R;
  xx = p2.x / con;
  yy = p2.y / con;
  xys = xx * xx + yy * yy;
  if (xys > 1) {
    con = Math.sqrt(xys);
    xx /= con;
    yy /= con;
    xys = 1;
  }
  c1 = -Math.abs(yy) * (1 + xys);
  c2 = c1 - 2 * yy * yy + xx * xx;
  c3 = -2 * c1 + 1 + 2 * yy * yy + xys * xys;
  d2 = yy * yy / c3 + (2 * c2 * c2 * c2 / c3 / c3 / c3 - 9 * c1 * c2 / c3 / c3) / 27;
  a1 = (c1 - c2 * c2 / 3 / c3) / c3;
  m1 = 2 * Math.sqrt(-a1 / 3);
  con = 3 * d2 / a1 / m1;
  if (Math.abs(con) > 1) {
    if (con >= 0) {
      con = 1;
    } else {
      con = -1;
    }
  }
  th1 = Math.acos(con) / 3;
  if (p2.y >= 0) {
    lat = (-m1 * Math.cos(th1 + Math.PI / 3) - c2 / 3 / c3) * Math.PI;
  } else {
    lat = -(-m1 * Math.cos(th1 + Math.PI / 3) - c2 / 3 / c3) * Math.PI;
  }
  if (Math.abs(xx) < EPSLN) {
    lon = this.long0;
  } else {
    lon = adjust_lon_default(this.long0 + Math.PI * (xys - 1 + Math.sqrt(1 + 2 * (xx * xx - yy * yy) + xys * xys)) / 2 / xx, this.over);
  }
  p2.x = lon;
  p2.y = lat;
  return p2;
}
var names29 = ["Van_der_Grinten_I", "VanDerGrinten", "Van_der_Grinten", "vandg"];
var vandg_default = {
  init: init28,
  forward: forward26,
  inverse: inverse26,
  names: names29
};

// node_modules/proj4/lib/common/vincenty.js
function vincentyInverse(lat1, lon1, lat2, lon2, a2, f2) {
  const L = lon2 - lon1;
  const U1 = Math.atan((1 - f2) * Math.tan(lat1));
  const U2 = Math.atan((1 - f2) * Math.tan(lat2));
  const sinU1 = Math.sin(U1), cosU1 = Math.cos(U1);
  const sinU2 = Math.sin(U2), cosU2 = Math.cos(U2);
  let lambda = L, lambdaP, iterLimit = 100;
  let sinLambda, cosLambda, sinSigma, cosSigma, sigma, sinAlpha, cos2Alpha, cos2SigmaM, C11;
  let uSq, A5, B, deltaSigma, s2;
  do {
    sinLambda = Math.sin(lambda);
    cosLambda = Math.cos(lambda);
    sinSigma = Math.sqrt(
      cosU2 * sinLambda * (cosU2 * sinLambda) + (cosU1 * sinU2 - sinU1 * cosU2 * cosLambda) * (cosU1 * sinU2 - sinU1 * cosU2 * cosLambda)
    );
    if (sinSigma === 0) {
      return { azi1: 0, s12: 0 };
    }
    cosSigma = sinU1 * sinU2 + cosU1 * cosU2 * cosLambda;
    sigma = Math.atan2(sinSigma, cosSigma);
    sinAlpha = cosU1 * cosU2 * sinLambda / sinSigma;
    cos2Alpha = 1 - sinAlpha * sinAlpha;
    cos2SigmaM = cos2Alpha !== 0 ? cosSigma - 2 * sinU1 * sinU2 / cos2Alpha : 0;
    C11 = f2 / 16 * cos2Alpha * (4 + f2 * (4 - 3 * cos2Alpha));
    lambdaP = lambda;
    lambda = L + (1 - C11) * f2 * sinAlpha * (sigma + C11 * sinSigma * (cos2SigmaM + C11 * cosSigma * (-1 + 2 * cos2SigmaM * cos2SigmaM)));
  } while (Math.abs(lambda - lambdaP) > 1e-12 && --iterLimit > 0);
  if (iterLimit === 0) {
    return { azi1: NaN, s12: NaN };
  }
  uSq = cos2Alpha * (a2 * a2 - a2 * (1 - f2) * (a2 * (1 - f2))) / (a2 * (1 - f2) * (a2 * (1 - f2)));
  A5 = 1 + uSq / 16384 * (4096 + uSq * (-768 + uSq * (320 - 175 * uSq)));
  B = uSq / 1024 * (256 + uSq * (-128 + uSq * (74 - 47 * uSq)));
  deltaSigma = B * sinSigma * (cos2SigmaM + B / 4 * (cosSigma * (-1 + 2 * cos2SigmaM * cos2SigmaM) - B / 6 * cos2SigmaM * (-3 + 4 * sinSigma * sinSigma) * (-3 + 4 * cos2SigmaM * cos2SigmaM)));
  s2 = a2 * (1 - f2) * A5 * (sigma - deltaSigma);
  const azi1 = Math.atan2(cosU2 * sinLambda, cosU1 * sinU2 - sinU1 * cosU2 * cosLambda);
  return { azi1, s12: s2 };
}
function vincentyDirect(lat1, lon1, azi1, s12, a2, f2) {
  const U1 = Math.atan((1 - f2) * Math.tan(lat1));
  const sinU1 = Math.sin(U1), cosU1 = Math.cos(U1);
  const sinAlpha1 = Math.sin(azi1), cosAlpha1 = Math.cos(azi1);
  const sigma1 = Math.atan2(sinU1, cosU1 * cosAlpha1);
  const sinAlpha = cosU1 * sinAlpha1;
  const cos2Alpha = 1 - sinAlpha * sinAlpha;
  const uSq = cos2Alpha * (a2 * a2 - a2 * (1 - f2) * (a2 * (1 - f2))) / (a2 * (1 - f2) * (a2 * (1 - f2)));
  const A5 = 1 + uSq / 16384 * (4096 + uSq * (-768 + uSq * (320 - 175 * uSq)));
  const B = uSq / 1024 * (256 + uSq * (-128 + uSq * (74 - 47 * uSq)));
  let sigma = s12 / (a2 * (1 - f2) * A5), sigmaP, iterLimit = 100;
  let cos2SigmaM, sinSigma, cosSigma, deltaSigma;
  do {
    cos2SigmaM = Math.cos(2 * sigma1 + sigma);
    sinSigma = Math.sin(sigma);
    cosSigma = Math.cos(sigma);
    deltaSigma = B * sinSigma * (cos2SigmaM + B / 4 * (cosSigma * (-1 + 2 * cos2SigmaM * cos2SigmaM) - B / 6 * cos2SigmaM * (-3 + 4 * sinSigma * sinSigma) * (-3 + 4 * cos2SigmaM * cos2SigmaM)));
    sigmaP = sigma;
    sigma = s12 / (a2 * (1 - f2) * A5) + deltaSigma;
  } while (Math.abs(sigma - sigmaP) > 1e-12 && --iterLimit > 0);
  if (iterLimit === 0) {
    return { lat2: NaN, lon2: NaN };
  }
  const tmp = sinU1 * sinSigma - cosU1 * cosSigma * cosAlpha1;
  const lat2 = Math.atan2(
    sinU1 * cosSigma + cosU1 * sinSigma * cosAlpha1,
    (1 - f2) * Math.sqrt(sinAlpha * sinAlpha + tmp * tmp)
  );
  const lambda = Math.atan2(
    sinSigma * sinAlpha1,
    cosU1 * cosSigma - sinU1 * sinSigma * cosAlpha1
  );
  const C11 = f2 / 16 * cos2Alpha * (4 + f2 * (4 - 3 * cos2Alpha));
  const L = lambda - (1 - C11) * f2 * sinAlpha * (sigma + C11 * sinSigma * (cos2SigmaM + C11 * cosSigma * (-1 + 2 * cos2SigmaM * cos2SigmaM)));
  const lon2 = lon1 + L;
  return { lat2, lon2 };
}

// node_modules/proj4/lib/projections/aeqd.js
function init29() {
  this.sin_p12 = Math.sin(this.lat0);
  this.cos_p12 = Math.cos(this.lat0);
  this.f = this.es / (1 + Math.sqrt(1 - this.es));
  this.guam = (this.guam === true || getNormalizedProjName(this.projName).toLowerCase() === "guam_projection") && this.es !== 0;
  if (this.guam) {
    this.en = pj_enfn_default(this.es);
    this.M1 = pj_mlfn_default(this.lat0, this.sin_p12, this.cos_p12, this.en);
  }
}
function forward27(p2) {
  var lon = p2.x;
  var lat = p2.y;
  var sinphi = Math.sin(p2.y);
  var cosphi = Math.cos(p2.y);
  var dlon = adjust_lon_default(lon - this.long0, this.over);
  var e0, e1, e2, e3, Mlp, Ml, c2, kp, cos_c, vars, azi1, t2;
  if (this.sphere) {
    if (Math.abs(this.sin_p12 - 1) <= EPSLN) {
      p2.x = this.x0 + this.a * (HALF_PI - lat) * Math.sin(dlon);
      p2.y = this.y0 - this.a * (HALF_PI - lat) * Math.cos(dlon);
      return p2;
    } else if (Math.abs(this.sin_p12 + 1) <= EPSLN) {
      p2.x = this.x0 + this.a * (HALF_PI + lat) * Math.sin(dlon);
      p2.y = this.y0 + this.a * (HALF_PI + lat) * Math.cos(dlon);
      return p2;
    } else {
      cos_c = this.sin_p12 * sinphi + this.cos_p12 * cosphi * Math.cos(dlon);
      c2 = Math.acos(cos_c);
      kp = c2 ? c2 / Math.sin(c2) : 1;
      p2.x = this.x0 + this.a * kp * cosphi * Math.sin(dlon);
      p2.y = this.y0 + this.a * kp * (this.cos_p12 * sinphi - this.sin_p12 * cosphi * Math.cos(dlon));
      return p2;
    }
  } else if (this.guam) {
    t2 = 1 / Math.sqrt(1 - this.es * sinphi * sinphi);
    p2.x = this.x0 + this.a * dlon * cosphi * t2;
    p2.y = this.y0 + this.a * (pj_mlfn_default(lat, sinphi, cosphi, this.en) - this.M1 + 0.5 * dlon * dlon * cosphi * sinphi * t2);
    return p2;
  } else {
    e0 = e0fn_default(this.es);
    e1 = e1fn_default(this.es);
    e2 = e2fn_default(this.es);
    e3 = e3fn_default(this.es);
    if (Math.abs(this.sin_p12 - 1) <= EPSLN) {
      Mlp = this.a * mlfn_default(e0, e1, e2, e3, HALF_PI);
      Ml = this.a * mlfn_default(e0, e1, e2, e3, lat);
      p2.x = this.x0 + (Mlp - Ml) * Math.sin(dlon);
      p2.y = this.y0 - (Mlp - Ml) * Math.cos(dlon);
      return p2;
    } else if (Math.abs(this.sin_p12 + 1) <= EPSLN) {
      Mlp = this.a * mlfn_default(e0, e1, e2, e3, HALF_PI);
      Ml = this.a * mlfn_default(e0, e1, e2, e3, lat);
      p2.x = this.x0 + (Mlp + Ml) * Math.sin(dlon);
      p2.y = this.y0 + (Mlp + Ml) * Math.cos(dlon);
      return p2;
    } else {
      if (Math.abs(lon) < EPSLN && Math.abs(lat - this.lat0) < EPSLN) {
        p2.x = this.x0;
        p2.y = this.y0;
        return p2;
      }
      vars = vincentyInverse(this.lat0, this.long0, lat, lon, this.a, this.f);
      azi1 = vars.azi1;
      p2.x = this.x0 + vars.s12 * Math.sin(azi1);
      p2.y = this.y0 + vars.s12 * Math.cos(azi1);
      return p2;
    }
  }
}
function inverse27(p2) {
  p2.x -= this.x0;
  p2.y -= this.y0;
  var rh, z, sinz, cosz, lon, lat, con, e0, e1, e2, e3, Mlp, M2, azi1, s12, vars, x, x2, t2, i2;
  if (this.sphere) {
    rh = Math.sqrt(p2.x * p2.x + p2.y * p2.y);
    if (rh > 2 * HALF_PI * this.a) {
      return;
    }
    z = rh / this.a;
    sinz = Math.sin(z);
    cosz = Math.cos(z);
    lon = this.long0;
    if (Math.abs(rh) <= EPSLN) {
      lat = this.lat0;
    } else {
      lat = asinz_default(cosz * this.sin_p12 + p2.y * sinz * this.cos_p12 / rh);
      con = Math.abs(this.lat0) - HALF_PI;
      if (Math.abs(con) <= EPSLN) {
        if (this.lat0 >= 0) {
          lon = adjust_lon_default(this.long0 + Math.atan2(p2.x, -p2.y), this.over);
        } else {
          lon = adjust_lon_default(this.long0 - Math.atan2(-p2.x, p2.y), this.over);
        }
      } else {
        lon = adjust_lon_default(this.long0 + Math.atan2(p2.x * sinz, rh * this.cos_p12 * cosz - p2.y * this.sin_p12 * sinz), this.over);
      }
    }
    p2.x = lon;
    p2.y = lat;
    return p2;
  } else if (this.guam) {
    x = p2.x / this.a;
    x2 = 0.5 * x * x;
    lat = this.lat0;
    for (i2 = 0; i2 < 3; ++i2) {
      t2 = this.e * Math.sin(lat);
      t2 = Math.sqrt(1 - t2 * t2);
      lat = pj_inv_mlfn_default(this.M1 + p2.y / this.a - x2 * Math.tan(lat) * t2, this.es, this.en);
    }
    p2.x = adjust_lon_default(this.long0 + x * t2 / Math.cos(lat), this.over);
    p2.y = lat;
    return p2;
  } else {
    e0 = e0fn_default(this.es);
    e1 = e1fn_default(this.es);
    e2 = e2fn_default(this.es);
    e3 = e3fn_default(this.es);
    if (Math.abs(this.sin_p12 - 1) <= EPSLN) {
      Mlp = this.a * mlfn_default(e0, e1, e2, e3, HALF_PI);
      rh = Math.sqrt(p2.x * p2.x + p2.y * p2.y);
      M2 = Mlp - rh;
      lat = imlfn_default(M2 / this.a, e0, e1, e2, e3);
      lon = adjust_lon_default(this.long0 + Math.atan2(p2.x, -1 * p2.y), this.over);
      p2.x = lon;
      p2.y = lat;
      return p2;
    } else if (Math.abs(this.sin_p12 + 1) <= EPSLN) {
      Mlp = this.a * mlfn_default(e0, e1, e2, e3, HALF_PI);
      rh = Math.sqrt(p2.x * p2.x + p2.y * p2.y);
      M2 = rh - Mlp;
      lat = imlfn_default(M2 / this.a, e0, e1, e2, e3);
      lon = adjust_lon_default(this.long0 + Math.atan2(p2.x, p2.y), this.over);
      p2.x = lon;
      p2.y = lat;
      return p2;
    } else {
      azi1 = Math.atan2(p2.x, p2.y);
      s12 = Math.sqrt(p2.x * p2.x + p2.y * p2.y);
      vars = vincentyDirect(this.lat0, this.long0, azi1, s12, this.a, this.f);
      p2.x = vars.lon2;
      p2.y = vars.lat2;
      return p2;
    }
  }
}
var names30 = ["Azimuthal_Equidistant", "Guam_Projection", "aeqd"];
var aeqd_default = {
  init: init29,
  forward: forward27,
  inverse: inverse27,
  names: names30
};

// node_modules/proj4/lib/projections/ortho.js
var N_POLE2 = 1;
var S_POLE2 = 2;
var EQUIT2 = 3;
var OBLIQ2 = 4;
function init30() {
  var lat0 = this.lat0 || 0;
  this.sin_p14 = Math.sin(lat0);
  this.cos_p14 = Math.cos(lat0);
  this.sinalpha = Math.sin(this.alpha || 0);
  this.cosalpha = Math.cos(this.alpha || 0);
  if (Math.abs(Math.abs(lat0) - HALF_PI) <= EPSLN) {
    this.mode = lat0 < 0 ? S_POLE2 : N_POLE2;
  } else if (Math.abs(lat0) > EPSLN) {
    this.mode = OBLIQ2;
  } else {
    this.mode = EQUIT2;
  }
  this.nu0 = 1 / Math.sqrt(1 - this.es * this.sin_p14 * this.sin_p14);
  this.y_shift = this.es * this.nu0 * this.sin_p14 * this.cos_p14;
  this.y_scale = 1 / Math.sqrt(1 - this.es * this.cos_p14 * this.cos_p14);
}
function forward28(p2) {
  var sinphi, cosphi;
  var dlon;
  var coslon;
  var g2, x, y2, xp, yp, nu, ak;
  var lon = p2.x;
  var lat = p2.y;
  dlon = adjust_lon_default(lon - (this.long0 || 0), this.over);
  sinphi = Math.sin(lat);
  cosphi = Math.cos(lat);
  coslon = Math.cos(dlon);
  g2 = this.sin_p14 * sinphi + this.cos_p14 * cosphi * coslon;
  if (g2 > 0 || Math.abs(g2) <= EPSLN) {
    ak = this.a * this.k0;
    nu = 1 / Math.sqrt(1 - this.es * sinphi * sinphi);
    xp = ak * nu * cosphi * Math.sin(dlon);
    yp = ak * (nu * (sinphi * this.cos_p14 - cosphi * this.sin_p14 * coslon) + this.es * (this.nu0 * this.sin_p14 - nu * sinphi) * this.cos_p14);
    x = (this.x0 || 0) + this.cosalpha * xp - this.sinalpha * yp;
    y2 = (this.y0 || 0) + this.sinalpha * xp + this.cosalpha * yp;
  }
  p2.x = x;
  p2.y = y2;
  return p2;
}
function inverse28(p2) {
  var rh;
  var z;
  var sinz, cosz;
  var con;
  var lon, lat;
  var long0, lat0;
  var xf, yf, yr, rh2, sinphi2, sinphi, cosphi, sinlam, coslam;
  var nu, rho, j11, j12, j21, j22, det, dx, dy, dphi, dlam, i2;
  xf = p2.x - (this.x0 || 0);
  yf = p2.y - (this.y0 || 0);
  p2.x = (this.cosalpha * xf + this.sinalpha * yf) / this.k0;
  p2.y = (-this.sinalpha * xf + this.cosalpha * yf) / this.k0;
  if (this.es !== 0) {
    xf = p2.x / this.a;
    yf = p2.y / this.a;
    if (this.mode === N_POLE2 || this.mode === S_POLE2) {
      rh2 = xf * xf + yf * yf;
      if (rh2 >= 1 - 1e-15) {
        if (rh2 - 1 > EPSLN) {
          return null;
        }
        lat = 0;
      } else {
        lat = Math.acos(Math.sqrt(rh2 * (1 - this.es) / (1 - this.es * rh2))) * (this.mode === N_POLE2 ? 1 : -1);
      }
      lon = Math.atan2(xf, yf * (this.mode === N_POLE2 ? -1 : 1));
    } else if (this.mode === EQUIT2) {
      yr = yf * this.a / this.b;
      if (xf * xf + yr * yr > 1 + 1e-11) {
        return null;
      }
      con = (1 - this.es) / yf;
      sinphi2 = yf === 0 ? 0 : 1 / (con * con + this.es);
      if (sinphi2 > 1 - 1e-11) {
        lat = HALF_PI * (yf > 0 ? 1 : -1);
        lon = 0;
      } else {
        lat = Math.asin(Math.sqrt(sinphi2)) * (yf > 0 ? 1 : -1);
        sinlam = xf * Math.sqrt((1 - this.es * sinphi2) / (1 - sinphi2));
        lon = Math.abs(sinlam) - 1 > -1e-15 ? HALF_PI * (xf > 0 ? 1 : -1) : Math.asin(sinlam);
      }
    } else {
      yr = (yf - this.y_shift) / this.y_scale;
      rh2 = xf * xf + yr * yr;
      if (rh2 > 1 + 1e-11) {
        return null;
      }
      rh = Math.sqrt(rh2);
      if (rh <= EPSLN) {
        lat = this.lat0;
        lon = 0;
      } else {
        sinz = Math.min(rh, 1);
        cosz = Math.sqrt(1 - sinz * sinz);
        sinphi = cosz * this.sin_p14 + yr * sinz * this.cos_p14 / rh;
        lat = asinz_default(sinphi);
        lon = Math.atan2(xf * sinz * this.cos_p14, (cosz - this.sin_p14 * sinphi) * rh);
      }
      for (i2 = 0; i2 < 20; i2++) {
        sinphi = Math.sin(lat);
        cosphi = Math.cos(lat);
        sinlam = Math.sin(lon);
        coslam = Math.cos(lon);
        con = 1 - this.es * sinphi * sinphi;
        nu = 1 / Math.sqrt(con);
        rho = (1 - this.es) * nu / con;
        j11 = -rho * sinphi * sinlam;
        j12 = nu * cosphi * coslam;
        j21 = rho * (cosphi * this.cos_p14 + sinphi * this.sin_p14 * coslam);
        j22 = nu * this.sin_p14 * cosphi * sinlam;
        det = j11 * j22 - j12 * j21;
        dx = xf - nu * cosphi * sinlam;
        dy = yf - (nu * (sinphi * this.cos_p14 - cosphi * this.sin_p14 * coslam) + this.es * (this.nu0 * this.sin_p14 - nu * sinphi) * this.cos_p14);
        if (Math.abs(dx) < 1e-15 && Math.abs(dy) < 1e-15) {
          break;
        }
        dphi = (j22 * dx - j12 * dy) / det;
        dlam = (-j21 * dx + j11 * dy) / det;
        lat += dphi;
        if (lat > HALF_PI) {
          lat = HALF_PI - (lat - HALF_PI);
          lon = adjust_lon_default(lon + Math.PI);
        } else if (lat < -HALF_PI) {
          lat = -HALF_PI + (-HALF_PI - lat);
          lon = adjust_lon_default(lon + Math.PI);
        }
        lon += dlam;
        if (Math.abs(dphi) < 1e-12 && Math.abs(dlam) < 1e-12) {
          break;
        }
      }
      if (i2 === 20) {
        return null;
      }
    }
    p2.x = adjust_lon_default(lon + (this.long0 || 0), this.over);
    p2.y = lat;
    return p2;
  }
  rh = Math.sqrt(p2.x * p2.x + p2.y * p2.y);
  z = asinz_default(rh / this.a);
  sinz = Math.sin(z);
  cosz = Math.cos(z);
  long0 = this.long0 || 0;
  lat0 = this.lat0 || 0;
  lon = long0;
  if (Math.abs(rh) <= EPSLN) {
    lat = lat0;
    p2.x = lon;
    p2.y = lat;
    return p2;
  }
  lat = asinz_default(cosz * this.sin_p14 + p2.y * sinz * this.cos_p14 / rh);
  con = Math.abs(lat0) - HALF_PI;
  if (Math.abs(con) <= EPSLN) {
    if (lat0 >= 0) {
      lon = adjust_lon_default(long0 + Math.atan2(p2.x, -p2.y), this.over);
    } else {
      lon = adjust_lon_default(long0 - Math.atan2(-p2.x, p2.y), this.over);
    }
    p2.x = lon;
    p2.y = lat;
    return p2;
  }
  lon = adjust_lon_default(long0 + Math.atan2(p2.x * sinz, rh * this.cos_p14 * cosz - p2.y * this.sin_p14 * sinz), this.over);
  p2.x = lon;
  p2.y = lat;
  return p2;
}
var names31 = ["Orthographic", "Local_Orthographic", "ortho"];
var ortho_default = {
  init: init30,
  forward: forward28,
  inverse: inverse28,
  names: names31
};

// node_modules/proj4/lib/projections/qsc.js
var FACE_ENUM = {
  FRONT: 1,
  RIGHT: 2,
  BACK: 3,
  LEFT: 4,
  TOP: 5,
  BOTTOM: 6
};
var AREA_ENUM = {
  AREA_0: 1,
  AREA_1: 2,
  AREA_2: 3,
  AREA_3: 4
};
function init31() {
  this.lat_ts = this.lat_ts || 0;
  this.title = this.title || "Quadrilateralized Spherical Cube";
  if (this.lat0 >= HALF_PI - FORTPI / 2) {
    this.face = FACE_ENUM.TOP;
  } else if (this.lat0 <= -(HALF_PI - FORTPI / 2)) {
    this.face = FACE_ENUM.BOTTOM;
  } else if (Math.abs(this.long0) <= FORTPI) {
    this.face = FACE_ENUM.FRONT;
  } else if (Math.abs(this.long0) <= HALF_PI + FORTPI) {
    this.face = this.long0 > 0 ? FACE_ENUM.RIGHT : FACE_ENUM.LEFT;
  } else {
    this.face = FACE_ENUM.BACK;
  }
  if (this.es !== 0) {
    this.one_minus_f = 1 - (this.a - this.b) / this.a;
    this.one_minus_f_squared = this.one_minus_f * this.one_minus_f;
  }
}
function forward29(p2) {
  var xy = { x: 0, y: 0 };
  var lat, lon;
  var theta, phi;
  var t2, mu;
  var area = { value: 0 };
  p2.x -= this.long0;
  if (this.es !== 0) {
    lat = Math.atan(this.one_minus_f_squared * Math.tan(p2.y));
  } else {
    lat = p2.y;
  }
  lon = p2.x;
  if (this.face === FACE_ENUM.TOP) {
    phi = HALF_PI - lat;
    if (lon >= FORTPI && lon <= HALF_PI + FORTPI) {
      area.value = AREA_ENUM.AREA_0;
      theta = lon - HALF_PI;
    } else if (lon > HALF_PI + FORTPI || lon <= -(HALF_PI + FORTPI)) {
      area.value = AREA_ENUM.AREA_1;
      theta = lon > 0 ? lon - SPI : lon + SPI;
    } else if (lon > -(HALF_PI + FORTPI) && lon <= -FORTPI) {
      area.value = AREA_ENUM.AREA_2;
      theta = lon + HALF_PI;
    } else {
      area.value = AREA_ENUM.AREA_3;
      theta = lon;
    }
  } else if (this.face === FACE_ENUM.BOTTOM) {
    phi = HALF_PI + lat;
    if (lon >= FORTPI && lon <= HALF_PI + FORTPI) {
      area.value = AREA_ENUM.AREA_0;
      theta = -lon + HALF_PI;
    } else if (lon < FORTPI && lon >= -FORTPI) {
      area.value = AREA_ENUM.AREA_1;
      theta = -lon;
    } else if (lon < -FORTPI && lon >= -(HALF_PI + FORTPI)) {
      area.value = AREA_ENUM.AREA_2;
      theta = -lon - HALF_PI;
    } else {
      area.value = AREA_ENUM.AREA_3;
      theta = lon > 0 ? -lon + SPI : -lon - SPI;
    }
  } else {
    var q, r2, s2;
    var sinlat, coslat;
    var sinlon, coslon;
    if (this.face === FACE_ENUM.RIGHT) {
      lon = qsc_shift_lon_origin(lon, +HALF_PI);
    } else if (this.face === FACE_ENUM.BACK) {
      lon = qsc_shift_lon_origin(lon, +SPI);
    } else if (this.face === FACE_ENUM.LEFT) {
      lon = qsc_shift_lon_origin(lon, -HALF_PI);
    }
    sinlat = Math.sin(lat);
    coslat = Math.cos(lat);
    sinlon = Math.sin(lon);
    coslon = Math.cos(lon);
    q = coslat * coslon;
    r2 = coslat * sinlon;
    s2 = sinlat;
    if (this.face === FACE_ENUM.FRONT) {
      phi = Math.acos(q);
      theta = qsc_fwd_equat_face_theta(phi, s2, r2, area);
    } else if (this.face === FACE_ENUM.RIGHT) {
      phi = Math.acos(r2);
      theta = qsc_fwd_equat_face_theta(phi, s2, -q, area);
    } else if (this.face === FACE_ENUM.BACK) {
      phi = Math.acos(-q);
      theta = qsc_fwd_equat_face_theta(phi, s2, -r2, area);
    } else if (this.face === FACE_ENUM.LEFT) {
      phi = Math.acos(-r2);
      theta = qsc_fwd_equat_face_theta(phi, s2, q, area);
    } else {
      phi = theta = 0;
      area.value = AREA_ENUM.AREA_0;
    }
  }
  mu = Math.atan(12 / SPI * (theta + Math.acos(Math.sin(theta) * Math.cos(FORTPI)) - HALF_PI));
  t2 = Math.sqrt((1 - Math.cos(phi)) / (Math.cos(mu) * Math.cos(mu)) / (1 - Math.cos(Math.atan(1 / Math.cos(theta)))));
  if (area.value === AREA_ENUM.AREA_1) {
    mu += HALF_PI;
  } else if (area.value === AREA_ENUM.AREA_2) {
    mu += SPI;
  } else if (area.value === AREA_ENUM.AREA_3) {
    mu += 1.5 * SPI;
  }
  xy.x = t2 * Math.cos(mu);
  xy.y = t2 * Math.sin(mu);
  xy.x = xy.x * this.a + this.x0;
  xy.y = xy.y * this.a + this.y0;
  p2.x = xy.x;
  p2.y = xy.y;
  return p2;
}
function inverse29(p2) {
  var lp = { lam: 0, phi: 0 };
  var mu, nu, cosmu, tannu;
  var tantheta, theta, cosphi, phi;
  var t2;
  var area = { value: 0 };
  p2.x = (p2.x - this.x0) / this.a;
  p2.y = (p2.y - this.y0) / this.a;
  nu = Math.atan(Math.sqrt(p2.x * p2.x + p2.y * p2.y));
  mu = Math.atan2(p2.y, p2.x);
  if (p2.x >= 0 && p2.x >= Math.abs(p2.y)) {
    area.value = AREA_ENUM.AREA_0;
  } else if (p2.y >= 0 && p2.y >= Math.abs(p2.x)) {
    area.value = AREA_ENUM.AREA_1;
    mu -= HALF_PI;
  } else if (p2.x < 0 && -p2.x >= Math.abs(p2.y)) {
    area.value = AREA_ENUM.AREA_2;
    mu = mu < 0 ? mu + SPI : mu - SPI;
  } else {
    area.value = AREA_ENUM.AREA_3;
    mu += HALF_PI;
  }
  t2 = SPI / 12 * Math.tan(mu);
  tantheta = Math.sin(t2) / (Math.cos(t2) - 1 / Math.sqrt(2));
  theta = Math.atan(tantheta);
  cosmu = Math.cos(mu);
  tannu = Math.tan(nu);
  cosphi = 1 - cosmu * cosmu * tannu * tannu * (1 - Math.cos(Math.atan(1 / Math.cos(theta))));
  if (cosphi < -1) {
    cosphi = -1;
  } else if (cosphi > 1) {
    cosphi = 1;
  }
  if (this.face === FACE_ENUM.TOP) {
    phi = Math.acos(cosphi);
    lp.phi = HALF_PI - phi;
    if (area.value === AREA_ENUM.AREA_0) {
      lp.lam = theta + HALF_PI;
    } else if (area.value === AREA_ENUM.AREA_1) {
      lp.lam = theta < 0 ? theta + SPI : theta - SPI;
    } else if (area.value === AREA_ENUM.AREA_2) {
      lp.lam = theta - HALF_PI;
    } else {
      lp.lam = theta;
    }
  } else if (this.face === FACE_ENUM.BOTTOM) {
    phi = Math.acos(cosphi);
    lp.phi = phi - HALF_PI;
    if (area.value === AREA_ENUM.AREA_0) {
      lp.lam = -theta + HALF_PI;
    } else if (area.value === AREA_ENUM.AREA_1) {
      lp.lam = -theta;
    } else if (area.value === AREA_ENUM.AREA_2) {
      lp.lam = -theta - HALF_PI;
    } else {
      lp.lam = theta < 0 ? -theta - SPI : -theta + SPI;
    }
  } else {
    var q, r2, s2;
    q = cosphi;
    t2 = q * q;
    if (t2 >= 1) {
      s2 = 0;
    } else {
      s2 = Math.sqrt(1 - t2) * Math.sin(theta);
    }
    t2 += s2 * s2;
    if (t2 >= 1) {
      r2 = 0;
    } else {
      r2 = Math.sqrt(1 - t2);
    }
    if (area.value === AREA_ENUM.AREA_1) {
      t2 = r2;
      r2 = -s2;
      s2 = t2;
    } else if (area.value === AREA_ENUM.AREA_2) {
      r2 = -r2;
      s2 = -s2;
    } else if (area.value === AREA_ENUM.AREA_3) {
      t2 = r2;
      r2 = s2;
      s2 = -t2;
    }
    if (this.face === FACE_ENUM.RIGHT) {
      t2 = q;
      q = -r2;
      r2 = t2;
    } else if (this.face === FACE_ENUM.BACK) {
      q = -q;
      r2 = -r2;
    } else if (this.face === FACE_ENUM.LEFT) {
      t2 = q;
      q = r2;
      r2 = -t2;
    }
    lp.phi = Math.acos(-s2) - HALF_PI;
    lp.lam = Math.atan2(r2, q);
    if (this.face === FACE_ENUM.RIGHT) {
      lp.lam = qsc_shift_lon_origin(lp.lam, -HALF_PI);
    } else if (this.face === FACE_ENUM.BACK) {
      lp.lam = qsc_shift_lon_origin(lp.lam, -SPI);
    } else if (this.face === FACE_ENUM.LEFT) {
      lp.lam = qsc_shift_lon_origin(lp.lam, +HALF_PI);
    }
  }
  if (this.es !== 0) {
    var invert_sign;
    var tanphi, xa;
    invert_sign = lp.phi < 0 ? 1 : 0;
    tanphi = Math.tan(lp.phi);
    xa = this.b / Math.sqrt(tanphi * tanphi + this.one_minus_f_squared);
    lp.phi = Math.atan(Math.sqrt(this.a * this.a - xa * xa) / (this.one_minus_f * xa));
    if (invert_sign) {
      lp.phi = -lp.phi;
    }
  }
  lp.lam += this.long0;
  p2.x = lp.lam;
  p2.y = lp.phi;
  return p2;
}
function qsc_fwd_equat_face_theta(phi, y2, x, area) {
  var theta;
  if (phi < EPSLN) {
    area.value = AREA_ENUM.AREA_0;
    theta = 0;
  } else {
    theta = Math.atan2(y2, x);
    if (Math.abs(theta) <= FORTPI) {
      area.value = AREA_ENUM.AREA_0;
    } else if (theta > FORTPI && theta <= HALF_PI + FORTPI) {
      area.value = AREA_ENUM.AREA_1;
      theta -= HALF_PI;
    } else if (theta > HALF_PI + FORTPI || theta <= -(HALF_PI + FORTPI)) {
      area.value = AREA_ENUM.AREA_2;
      theta = theta >= 0 ? theta - SPI : theta + SPI;
    } else {
      area.value = AREA_ENUM.AREA_3;
      theta += HALF_PI;
    }
  }
  return theta;
}
function qsc_shift_lon_origin(lon, offset) {
  var slon = lon + offset;
  if (slon < -SPI) {
    slon += TWO_PI;
  } else if (slon > +SPI) {
    slon -= TWO_PI;
  }
  return slon;
}
var names32 = ["Quadrilateralized Spherical Cube", "Quadrilateralized_Spherical_Cube", "qsc"];
var qsc_default = {
  init: init31,
  forward: forward29,
  inverse: inverse29,
  names: names32
};

// node_modules/proj4/lib/projections/robin.js
var COEFS_X = [
  [1, 22199e-21, -715515e-10, 31103e-10],
  [0.9986, -482243e-9, -24897e-9, -13309e-10],
  [0.9954, -83103e-8, -448605e-10, -986701e-12],
  [0.99, -135364e-8, -59661e-9, 36777e-10],
  [0.9822, -167442e-8, -449547e-11, -572411e-11],
  [0.973, -214868e-8, -903571e-10, 18736e-12],
  [0.96, -305085e-8, -900761e-10, 164917e-11],
  [0.9427, -382792e-8, -653386e-10, -26154e-10],
  [0.9216, -467746e-8, -10457e-8, 481243e-11],
  [0.8962, -536223e-8, -323831e-10, -543432e-11],
  [0.8679, -609363e-8, -113898e-9, 332484e-11],
  [0.835, -698325e-8, -640253e-10, 934959e-12],
  [0.7986, -755338e-8, -500009e-10, 935324e-12],
  [0.7597, -798324e-8, -35971e-9, -227626e-11],
  [0.7186, -851367e-8, -701149e-10, -86303e-10],
  [0.6732, -986209e-8, -199569e-9, 191974e-10],
  [0.6213, -0.010418, 883923e-10, 624051e-11],
  [0.5722, -906601e-8, 182e-6, 624051e-11],
  [0.5322, -677797e-8, 275608e-9, 624051e-11]
];
var COEFS_Y = [
  [-520417e-23, 0.0124, 121431e-23, -845284e-16],
  [0.062, 0.0124, -126793e-14, 422642e-15],
  [0.124, 0.0124, 507171e-14, -160604e-14],
  [0.186, 0.0123999, -190189e-13, 600152e-14],
  [0.248, 0.0124002, 710039e-13, -224e-10],
  [0.31, 0.0123992, -264997e-12, 835986e-13],
  [0.372, 0.0124029, 988983e-12, -311994e-12],
  [0.434, 0.0123893, -369093e-11, -435621e-12],
  [0.4958, 0.0123198, -102252e-10, -345523e-12],
  [0.5571, 0.0121916, -154081e-10, -582288e-12],
  [0.6176, 0.0119938, -241424e-10, -525327e-12],
  [0.6769, 0.011713, -320223e-10, -516405e-12],
  [0.7346, 0.0113541, -397684e-10, -609052e-12],
  [0.7903, 0.0109107, -489042e-10, -104739e-11],
  [0.8435, 0.0103431, -64615e-9, -140374e-14],
  [0.8936, 969686e-8, -64636e-9, -8547e-9],
  [0.9394, 840947e-8, -192841e-9, -42106e-10],
  [0.9761, 616527e-8, -256e-6, -42106e-10],
  [1, 328947e-8, -319159e-9, -42106e-10]
];
var FXC = 0.8487;
var FYC = 1.3523;
var C12 = R2D / 5;
var RC1 = 1 / C12;
var NODES = 18;
var poly3_val = function(coefs, x) {
  return coefs[0] + x * (coefs[1] + x * (coefs[2] + x * coefs[3]));
};
var poly3_der = function(coefs, x) {
  return coefs[1] + x * (2 * coefs[2] + x * 3 * coefs[3]);
};
function newton_rapshon(f_df, start2, max_err, iters) {
  var x = start2;
  for (; iters; --iters) {
    var upd = f_df(x);
    x -= upd;
    if (Math.abs(upd) < max_err) {
      break;
    }
  }
  return x;
}
function init32() {
  this.es = 0;
  this.title = this.title || "Robinson";
}
function forward30(ll) {
  var lon = adjust_lon_default(ll.x - this.long0, this.over);
  var dphi = Math.abs(ll.y);
  var i2 = Math.floor(dphi * C12);
  if (i2 < 0) {
    i2 = 0;
  } else if (i2 >= NODES) {
    i2 = NODES - 1;
  }
  dphi = R2D * (dphi - RC1 * i2);
  var xy = {
    x: poly3_val(COEFS_X[i2], dphi) * lon,
    y: poly3_val(COEFS_Y[i2], dphi)
  };
  if (ll.y < 0) {
    xy.y = -xy.y;
  }
  xy.x = xy.x * this.a * FXC + this.x0;
  xy.y = xy.y * this.a * FYC + this.y0;
  if (ll.z !== void 0) {
    xy.z = ll.z;
  }
  if (ll.m !== void 0) {
    xy.m = ll.m;
  }
  return xy;
}
function inverse30(xy) {
  var ll = {
    x: (xy.x - this.x0) / (this.a * FXC),
    y: Math.abs(xy.y - this.y0) / (this.a * FYC)
  };
  if (ll.y >= 1) {
    ll.x /= COEFS_X[NODES][0];
    ll.y = xy.y < 0 ? -HALF_PI : HALF_PI;
  } else {
    var i2 = Math.floor(ll.y * NODES);
    if (i2 < 0) {
      i2 = 0;
    } else if (i2 >= NODES) {
      i2 = NODES - 1;
    }
    for (; ; ) {
      if (COEFS_Y[i2][0] > ll.y) {
        --i2;
      } else if (COEFS_Y[i2 + 1][0] <= ll.y) {
        ++i2;
      } else {
        break;
      }
    }
    var coefs = COEFS_Y[i2];
    var t2 = 5 * (ll.y - coefs[0]) / (COEFS_Y[i2 + 1][0] - coefs[0]);
    t2 = newton_rapshon(function(x) {
      return (poly3_val(coefs, x) - ll.y) / poly3_der(coefs, x);
    }, t2, EPSLN, 100);
    ll.x /= poly3_val(COEFS_X[i2], t2);
    ll.y = (5 * i2 + t2) * D2R;
    if (xy.y < 0) {
      ll.y = -ll.y;
    }
  }
  if (!this.over && Math.abs(ll.x) > Math.PI) {
    ll.x = sign_default(ll.x) * Math.PI;
  }
  ll.x = adjust_lon_default(ll.x + this.long0, this.over);
  if (xy.z !== void 0) {
    ll.z = xy.z;
  }
  if (xy.m !== void 0) {
    ll.m = xy.m;
  }
  return ll;
}
var names33 = ["Robinson", "robin"];
var robin_default = {
  init: init32,
  forward: forward30,
  inverse: inverse30,
  names: names33
};

// node_modules/proj4/lib/projections/geocent.js
function init33() {
  this.name = "geocent";
}
function forward31(p2) {
  var point = geodeticToGeocentric(p2, this.es, this.a);
  return point;
}
function inverse31(p2) {
  var point = geocentricToGeodetic(p2, this.es, this.a, this.b);
  return point;
}
var names34 = ["Geocentric", "geocentric", "geocent", "Geocent"];
var geocent_default = {
  init: init33,
  forward: forward31,
  inverse: inverse31,
  names: names34
};

// node_modules/proj4/lib/projections/tpers.js
var mode = {
  N_POLE: 0,
  S_POLE: 1,
  EQUIT: 2,
  OBLIQ: 3
};
var params = {
  h: { def: 1e5, num: true },
  // default is Karman line, no default in PROJ.7
  azi: { def: 0, num: true, degrees: true },
  // default is North
  tilt: { def: 0, num: true, degrees: true },
  // default is Nadir
  long0: { def: 0, num: true },
  // default is Greenwich, conversion to rad is automatic
  lat0: { def: 0, num: true }
  // default is Equator, conversion to rad is automatic
};
function init34() {
  Object.keys(params).forEach(function(p2) {
    if (typeof this[p2] === "undefined") {
      this[p2] = params[p2].def;
    } else if (params[p2].num && isNaN(this[p2])) {
      throw new Error("Invalid parameter value, must be numeric " + p2 + " = " + this[p2]);
    } else if (params[p2].num) {
      this[p2] = parseFloat(this[p2]);
    }
    if (params[p2].degrees) {
      this[p2] = this[p2] * D2R;
    }
  }.bind(this));
  if (Math.abs(Math.abs(this.lat0) - HALF_PI) < EPSLN) {
    this.mode = this.lat0 < 0 ? mode.S_POLE : mode.N_POLE;
  } else if (Math.abs(this.lat0) < EPSLN) {
    this.mode = mode.EQUIT;
  } else {
    this.mode = mode.OBLIQ;
    this.sinph0 = Math.sin(this.lat0);
    this.cosph0 = Math.cos(this.lat0);
  }
  this.pn1 = this.h / this.a;
  if (this.pn1 <= 0 || this.pn1 > 1e10) {
    throw new Error("Invalid height");
  }
  this.p = 1 + this.pn1;
  this.rp = 1 / this.p;
  this.h1 = 1 / this.pn1;
  this.pfact = (this.p + 1) * this.h1;
  this.es = 0;
  var omega = this.tilt;
  var gamma = this.azi;
  this.cg = Math.cos(gamma);
  this.sg = Math.sin(gamma);
  this.cw = Math.cos(omega);
  this.sw = Math.sin(omega);
}
function forward32(p2) {
  p2.x -= this.long0;
  var sinphi = Math.sin(p2.y);
  var cosphi = Math.cos(p2.y);
  var coslam = Math.cos(p2.x);
  var x, y2;
  switch (this.mode) {
    case mode.OBLIQ:
      y2 = this.sinph0 * sinphi + this.cosph0 * cosphi * coslam;
      break;
    case mode.EQUIT:
      y2 = cosphi * coslam;
      break;
    case mode.S_POLE:
      y2 = -sinphi;
      break;
    case mode.N_POLE:
      y2 = sinphi;
      break;
  }
  y2 = this.pn1 / (this.p - y2);
  x = y2 * cosphi * Math.sin(p2.x);
  switch (this.mode) {
    case mode.OBLIQ:
      y2 *= this.cosph0 * sinphi - this.sinph0 * cosphi * coslam;
      break;
    case mode.EQUIT:
      y2 *= sinphi;
      break;
    case mode.N_POLE:
      y2 *= -(cosphi * coslam);
      break;
    case mode.S_POLE:
      y2 *= cosphi * coslam;
      break;
  }
  var yt, ba;
  yt = y2 * this.cg + x * this.sg;
  ba = 1 / (yt * this.sw * this.h1 + this.cw);
  x = (x * this.cg - y2 * this.sg) * this.cw * ba;
  y2 = yt * ba;
  p2.x = x * this.a;
  p2.y = y2 * this.a;
  return p2;
}
function inverse32(p2) {
  p2.x /= this.a;
  p2.y /= this.a;
  var r2 = { x: p2.x, y: p2.y };
  var bm, bq, yt;
  yt = 1 / (this.pn1 - p2.y * this.sw);
  bm = this.pn1 * p2.x * yt;
  bq = this.pn1 * p2.y * this.cw * yt;
  p2.x = bm * this.cg + bq * this.sg;
  p2.y = bq * this.cg - bm * this.sg;
  var rh = hypot_default(p2.x, p2.y);
  if (Math.abs(rh) < EPSLN) {
    r2.x = 0;
    r2.y = p2.y;
  } else {
    var cosz, sinz;
    sinz = 1 - rh * rh * this.pfact;
    sinz = (this.p - Math.sqrt(sinz)) / (this.pn1 / rh + rh / this.pn1);
    cosz = Math.sqrt(1 - sinz * sinz);
    switch (this.mode) {
      case mode.OBLIQ:
        r2.y = Math.asin(cosz * this.sinph0 + p2.y * sinz * this.cosph0 / rh);
        p2.y = (cosz - this.sinph0 * Math.sin(r2.y)) * rh;
        p2.x *= sinz * this.cosph0;
        break;
      case mode.EQUIT:
        r2.y = Math.asin(p2.y * sinz / rh);
        p2.y = cosz * rh;
        p2.x *= sinz;
        break;
      case mode.N_POLE:
        r2.y = Math.asin(cosz);
        p2.y = -p2.y;
        break;
      case mode.S_POLE:
        r2.y = -Math.asin(cosz);
        break;
    }
    r2.x = Math.atan2(p2.x, p2.y);
  }
  p2.x = r2.x + this.long0;
  p2.y = r2.y;
  return p2;
}
var names35 = ["Tilted_Perspective", "tpers"];
var tpers_default = {
  init: init34,
  forward: forward32,
  inverse: inverse32,
  names: names35
};

// node_modules/proj4/lib/projections/geos.js
function init35() {
  this.flip_axis = this.sweep === "x" ? 1 : 0;
  this.h = Number(this.h);
  this.radius_g_1 = this.h / this.a;
  if (this.radius_g_1 <= 0 || this.radius_g_1 > 1e10) {
    throw new Error();
  }
  this.radius_g = 1 + this.radius_g_1;
  this.C = this.radius_g * this.radius_g - 1;
  if (this.es !== 0) {
    var one_es = 1 - this.es;
    var rone_es = 1 / one_es;
    this.radius_p = Math.sqrt(one_es);
    this.radius_p2 = one_es;
    this.radius_p_inv2 = rone_es;
    this.shape = "ellipse";
  } else {
    this.radius_p = 1;
    this.radius_p2 = 1;
    this.radius_p_inv2 = 1;
    this.shape = "sphere";
  }
  if (!this.title) {
    this.title = "Geostationary Satellite View";
  }
}
function forward33(p2) {
  var lon = p2.x;
  var lat = p2.y;
  var tmp, v_x, v_y, v_z;
  lon = lon - this.long0;
  if (this.shape === "ellipse") {
    lat = Math.atan(this.radius_p2 * Math.tan(lat));
    var r2 = this.radius_p / hypot_default(this.radius_p * Math.cos(lat), Math.sin(lat));
    v_x = r2 * Math.cos(lon) * Math.cos(lat);
    v_y = r2 * Math.sin(lon) * Math.cos(lat);
    v_z = r2 * Math.sin(lat);
    if ((this.radius_g - v_x) * v_x - v_y * v_y - v_z * v_z * this.radius_p_inv2 < 0) {
      p2.x = Number.NaN;
      p2.y = Number.NaN;
      return p2;
    }
    tmp = this.radius_g - v_x;
    if (this.flip_axis) {
      p2.x = this.radius_g_1 * Math.atan(v_y / hypot_default(v_z, tmp));
      p2.y = this.radius_g_1 * Math.atan(v_z / tmp);
    } else {
      p2.x = this.radius_g_1 * Math.atan(v_y / tmp);
      p2.y = this.radius_g_1 * Math.atan(v_z / hypot_default(v_y, tmp));
    }
  } else if (this.shape === "sphere") {
    tmp = Math.cos(lat);
    v_x = Math.cos(lon) * tmp;
    v_y = Math.sin(lon) * tmp;
    v_z = Math.sin(lat);
    tmp = this.radius_g - v_x;
    if (this.flip_axis) {
      p2.x = this.radius_g_1 * Math.atan(v_y / hypot_default(v_z, tmp));
      p2.y = this.radius_g_1 * Math.atan(v_z / tmp);
    } else {
      p2.x = this.radius_g_1 * Math.atan(v_y / tmp);
      p2.y = this.radius_g_1 * Math.atan(v_z / hypot_default(v_y, tmp));
    }
  }
  p2.x = p2.x * this.a;
  p2.y = p2.y * this.a;
  return p2;
}
function inverse33(p2) {
  var v_x = -1;
  var v_y = 0;
  var v_z = 0;
  var a2, b2, det, k;
  p2.x = p2.x / this.a;
  p2.y = p2.y / this.a;
  if (this.shape === "ellipse") {
    if (this.flip_axis) {
      v_z = Math.tan(p2.y / this.radius_g_1);
      v_y = Math.tan(p2.x / this.radius_g_1) * hypot_default(1, v_z);
    } else {
      v_y = Math.tan(p2.x / this.radius_g_1);
      v_z = Math.tan(p2.y / this.radius_g_1) * hypot_default(1, v_y);
    }
    var v_zp = v_z / this.radius_p;
    a2 = v_y * v_y + v_zp * v_zp + v_x * v_x;
    b2 = 2 * this.radius_g * v_x;
    det = b2 * b2 - 4 * a2 * this.C;
    if (det < 0) {
      p2.x = Number.NaN;
      p2.y = Number.NaN;
      return p2;
    }
    k = (-b2 - Math.sqrt(det)) / (2 * a2);
    v_x = this.radius_g + k * v_x;
    v_y *= k;
    v_z *= k;
    p2.x = Math.atan2(v_y, v_x);
    p2.y = Math.atan(v_z * Math.cos(p2.x) / v_x);
    p2.y = Math.atan(this.radius_p_inv2 * Math.tan(p2.y));
  } else if (this.shape === "sphere") {
    if (this.flip_axis) {
      v_z = Math.tan(p2.y / this.radius_g_1);
      v_y = Math.tan(p2.x / this.radius_g_1) * Math.sqrt(1 + v_z * v_z);
    } else {
      v_y = Math.tan(p2.x / this.radius_g_1);
      v_z = Math.tan(p2.y / this.radius_g_1) * Math.sqrt(1 + v_y * v_y);
    }
    a2 = v_y * v_y + v_z * v_z + v_x * v_x;
    b2 = 2 * this.radius_g * v_x;
    det = b2 * b2 - 4 * a2 * this.C;
    if (det < 0) {
      p2.x = Number.NaN;
      p2.y = Number.NaN;
      return p2;
    }
    k = (-b2 - Math.sqrt(det)) / (2 * a2);
    v_x = this.radius_g + k * v_x;
    v_y *= k;
    v_z *= k;
    p2.x = Math.atan2(v_y, v_x);
    p2.y = Math.atan(v_z * Math.cos(p2.x) / v_x);
  }
  p2.x = p2.x + this.long0;
  return p2;
}
var names36 = ["Geostationary Satellite View", "Geostationary_Satellite", "geos"];
var geos_default = {
  init: init35,
  forward: forward33,
  inverse: inverse33,
  names: names36
};

// node_modules/proj4/lib/projections/eqearth.js
var A1 = 1.340264;
var A2 = -0.081106;
var A3 = 893e-6;
var A4 = 3796e-6;
var M = Math.sqrt(3) / 2;
function init36() {
  if (this.es !== 0) {
    this.apa = authset(this.es);
    this.qp = qsfnz_default(this.e, 1);
    this.rqda = Math.sqrt(0.5 * this.qp);
  }
}
function forward34(p2) {
  var lam = adjust_lon_default(p2.x - this.long0, this.over);
  var phi = p2.y;
  var sinphi = Math.sin(phi);
  if (this.es !== 0) {
    sinphi = qsfnz_default(this.e, sinphi) / this.qp;
  }
  var paramLat = Math.asin(M * sinphi), paramLatSq = paramLat * paramLat, paramLatPow6 = paramLatSq * paramLatSq * paramLatSq;
  p2.x = lam * Math.cos(paramLat) / (M * (A1 + 3 * A2 * paramLatSq + paramLatPow6 * (7 * A3 + 9 * A4 * paramLatSq)));
  p2.y = paramLat * (A1 + A2 * paramLatSq + paramLatPow6 * (A3 + A4 * paramLatSq));
  if (this.es !== 0) {
    p2.x *= this.rqda;
    p2.y *= this.rqda;
  }
  p2.x = this.a * p2.x + this.x0;
  p2.y = this.a * p2.y + this.y0;
  return p2;
}
function inverse34(p2) {
  p2.x = (p2.x - this.x0) / this.a;
  p2.y = (p2.y - this.y0) / this.a;
  if (this.es !== 0) {
    p2.x /= this.rqda;
    p2.y /= this.rqda;
  }
  var EPS = 1e-9, NITER = 12, paramLat = p2.y, paramLatSq, paramLatPow6, fy, fpy, dlat, i2;
  for (i2 = 0; i2 < NITER; ++i2) {
    paramLatSq = paramLat * paramLat;
    paramLatPow6 = paramLatSq * paramLatSq * paramLatSq;
    fy = paramLat * (A1 + A2 * paramLatSq + paramLatPow6 * (A3 + A4 * paramLatSq)) - p2.y;
    fpy = A1 + 3 * A2 * paramLatSq + paramLatPow6 * (7 * A3 + 9 * A4 * paramLatSq);
    paramLat -= dlat = fy / fpy;
    if (Math.abs(dlat) < EPS) {
      break;
    }
  }
  if (Math.abs(paramLat) > Math.PI / 3) {
    paramLat = sign_default(paramLat) * Math.PI / 3;
  }
  paramLatSq = paramLat * paramLat;
  paramLatPow6 = paramLatSq * paramLatSq * paramLatSq;
  p2.x = M * p2.x * (A1 + 3 * A2 * paramLatSq + paramLatPow6 * (7 * A3 + 9 * A4 * paramLatSq)) / Math.cos(paramLat);
  if (!this.over && Math.abs(p2.x) > Math.PI) {
    p2.x = sign_default(p2.x) * Math.PI;
  }
  p2.y = Math.asin(Math.sin(paramLat) / M);
  if (this.es !== 0) {
    p2.y = authlat(p2.y, this.apa);
  }
  p2.x = adjust_lon_default(p2.x + this.long0, this.over);
  return p2;
}
var names37 = ["eqearth", "Equal Earth", "Equal_Earth"];
var eqearth_default = {
  init: init36,
  forward: forward34,
  inverse: inverse34,
  names: names37
};

// node_modules/proj4/lib/projections/bonne.js
var EPS10 = 1e-10;
function init37() {
  var c2;
  this.phi1 = this.lat1;
  if (Math.abs(this.phi1) < EPS10) {
    throw new Error();
  }
  if (this.es) {
    this.en = pj_enfn_default(this.es);
    this.m1 = pj_mlfn_default(
      this.phi1,
      this.am1 = Math.sin(this.phi1),
      c2 = Math.cos(this.phi1),
      this.en
    );
    this.am1 = c2 / (Math.sqrt(1 - this.es * this.am1 * this.am1) * this.am1);
    this.inverse = e_inv;
    this.forward = e_fwd2;
  } else {
    if (Math.abs(this.phi1) + EPS10 >= HALF_PI) {
      this.cphi1 = 0;
    } else {
      this.cphi1 = 1 / Math.tan(this.phi1);
    }
    this.inverse = s_inv;
    this.forward = s_fwd;
  }
}
function e_fwd2(p2) {
  var lam = adjust_lon_default(p2.x - (this.long0 || 0), this.over);
  var phi = p2.y;
  var rh, E2, c2;
  rh = this.am1 + this.m1 - pj_mlfn_default(phi, E2 = Math.sin(phi), c2 = Math.cos(phi), this.en);
  E2 = c2 * lam / (rh * Math.sqrt(1 - this.es * E2 * E2));
  p2.x = rh * Math.sin(E2);
  p2.y = this.am1 - rh * Math.cos(E2);
  p2.x = this.a * p2.x + (this.x0 || 0);
  p2.y = this.a * p2.y + (this.y0 || 0);
  return p2;
}
function e_inv(p2) {
  p2.x = (p2.x - (this.x0 || 0)) / this.a;
  p2.y = (p2.y - (this.y0 || 0)) / this.a;
  var s2, rh, lam, phi;
  rh = hypot_default(p2.x, p2.y = this.am1 - p2.y);
  phi = pj_inv_mlfn_default(this.am1 + this.m1 - rh, this.es, this.en);
  if ((s2 = Math.abs(phi)) < HALF_PI) {
    s2 = Math.sin(phi);
    lam = rh * Math.atan2(p2.x, p2.y) * Math.sqrt(1 - this.es * s2 * s2) / Math.cos(phi);
  } else if (Math.abs(s2 - HALF_PI) <= EPS10) {
    lam = 0;
  } else {
    throw new Error();
  }
  p2.x = adjust_lon_default(lam + (this.long0 || 0), this.over);
  p2.y = adjust_lat_default(phi);
  return p2;
}
function s_fwd(p2) {
  var lam = adjust_lon_default(p2.x - (this.long0 || 0), this.over);
  var phi = p2.y;
  var E2, rh;
  rh = this.cphi1 + this.phi1 - phi;
  if (Math.abs(rh) > EPS10) {
    p2.x = rh * Math.sin(E2 = lam * Math.cos(phi) / rh);
    p2.y = this.cphi1 - rh * Math.cos(E2);
  } else {
    p2.x = p2.y = 0;
  }
  p2.x = this.a * p2.x + (this.x0 || 0);
  p2.y = this.a * p2.y + (this.y0 || 0);
  return p2;
}
function s_inv(p2) {
  p2.x = (p2.x - (this.x0 || 0)) / this.a;
  p2.y = (p2.y - (this.y0 || 0)) / this.a;
  var lam, phi;
  var rh = hypot_default(p2.x, p2.y = this.cphi1 - p2.y);
  phi = this.cphi1 + this.phi1 - rh;
  if (Math.abs(phi) > HALF_PI) {
    throw new Error();
  }
  if (Math.abs(Math.abs(phi) - HALF_PI) <= EPS10) {
    lam = 0;
  } else {
    lam = rh * Math.atan2(p2.x, p2.y) / Math.cos(phi);
  }
  p2.x = adjust_lon_default(lam + (this.long0 || 0), this.over);
  p2.y = adjust_lat_default(phi);
  return p2;
}
var names38 = ["bonne", "Bonne (Werner lat_1=90)"];
var bonne_default = {
  init: init37,
  names: names38
};

// node_modules/proj4/lib/projections/ob_tran.js
var projectionType = {
  OBLIQUE: {
    forward: forwardOblique,
    inverse: inverseOblique
  },
  TRANSVERSE: {
    forward: forwardTransverse,
    inverse: inverseTransverse
  }
};
var paramSets = {
  ROTATE: {
    o_alpha: "oAlpha",
    o_lon_c: "oLongC",
    o_lat_c: "oLatC"
  },
  NEW_POLE: {
    o_lat_p: "oLatP",
    o_lon_p: "oLongP"
  },
  NEW_EQUATOR: {
    o_lon_1: "oLong1",
    o_lat_1: "oLat1",
    o_lon_2: "oLong2",
    o_lat_2: "oLat2"
  }
};
function init38() {
  this.title = this.title || "General Oblique Transformation";
  this.isIdentity = names2.includes(this.o_proj);
  if (!this.o_proj) {
    throw new Error("Missing parameter: o_proj");
  }
  if (this.o_proj === `ob_tran`) {
    throw new Error("Invalid value for o_proj: " + this.o_proj);
  }
  const newProjStr = this.projStr.replace("+proj=ob_tran", "").replace("+o_proj=", "+proj=").trim();
  const oProj = Proj_default(newProjStr);
  if (!oProj) {
    throw new Error("Invalid parameter: o_proj. Unknown projection " + this.o_proj);
  }
  oProj.long0 = 0;
  this.obliqueProjection = oProj;
  let matchedSet;
  const paramSetsKeys = Object.keys(paramSets);
  const parseParam = (name) => {
    if (typeof this[name] === `undefined`) {
      return void 0;
    }
    const val = parseFloat(this[name]) * D2R;
    if (isNaN(val)) {
      throw new Error("Invalid value for " + name + ": " + this[name]);
    }
    return val;
  };
  for (let i2 = 0; i2 < paramSetsKeys.length; i2++) {
    const setKey = paramSetsKeys[i2];
    const set = paramSets[setKey];
    const params2 = Object.entries(set);
    const setHasParams = params2.some(
      ([p2]) => typeof this[p2] !== "undefined"
    );
    if (!setHasParams) {
      continue;
    }
    matchedSet = set;
    for (let ii = 0; ii < params2.length; ii++) {
      const [inputParam, param] = params2[ii];
      const val = parseParam(inputParam);
      if (typeof val === "undefined") {
        throw new Error("Missing parameter: " + inputParam + ".");
      }
      this[param] = val;
    }
    break;
  }
  if (!matchedSet) {
    throw new Error("No valid parameters provided for ob_tran projection.");
  }
  const { lamp, phip } = createRotation(this, matchedSet);
  this.lamp = lamp;
  if (Math.abs(phip) > EPSLN) {
    this.cphip = Math.cos(phip);
    this.sphip = Math.sin(phip);
    this.projectionType = projectionType.OBLIQUE;
  } else {
    this.projectionType = projectionType.TRANSVERSE;
  }
}
function forward35(p2) {
  return this.projectionType.forward(this, p2);
}
function inverse35(p2) {
  return this.projectionType.inverse(this, p2);
}
function createRotation(params2, how) {
  let phip, lamp;
  if (how === paramSets.ROTATE) {
    let lamc = params2.oLongC;
    let phic = params2.oLatC;
    let alpha = params2.oAlpha;
    if (Math.abs(Math.abs(phic) - HALF_PI) <= EPSLN) {
      throw new Error("Invalid value for o_lat_c: " + params2.o_lat_c + " should be < 90\xB0");
    }
    lamp = lamc + Math.atan2(-1 * Math.cos(alpha), -1 * Math.sin(alpha) * Math.sin(phic));
    phip = Math.asin(Math.cos(phic) * Math.sin(alpha));
  } else if (how === paramSets.NEW_POLE) {
    lamp = params2.oLongP;
    phip = params2.oLatP;
  } else {
    let lam1 = params2.oLong1;
    let phi1 = params2.oLat1;
    let lam2 = params2.oLong2;
    let phi2 = params2.oLat2;
    let con = Math.abs(phi1);
    if (Math.abs(phi1) > HALF_PI - EPSLN) {
      throw new Error("Invalid value for o_lat_1: " + params2.o_lat_1 + " should be < 90\xB0");
    }
    if (Math.abs(phi2) > HALF_PI - EPSLN) {
      throw new Error("Invalid value for o_lat_2: " + params2.o_lat_2 + " should be < 90\xB0");
    }
    if (Math.abs(phi1 - phi2) < EPSLN) {
      throw new Error("Invalid value for o_lat_1 and o_lat_2: o_lat_1 should be different from o_lat_2");
    }
    if (con < EPSLN) {
      throw new Error("Invalid value for o_lat_1: o_lat_1 should be different from zero");
    }
    lamp = Math.atan2(
      Math.cos(phi1) * Math.sin(phi2) * Math.cos(lam1) - Math.sin(phi1) * Math.cos(phi2) * Math.cos(lam2),
      Math.sin(phi1) * Math.cos(phi2) * Math.sin(lam2) - Math.cos(phi1) * Math.sin(phi2) * Math.sin(lam1)
    );
    phip = Math.atan(-1 * Math.cos(lamp - lam1) / Math.tan(phi1));
  }
  return { lamp, phip };
}
function forwardOblique(self2, lp) {
  let { x: lam, y: phi } = lp;
  lam = adjust_lon_default(lam - self2.long0, self2.over);
  const coslam = Math.cos(lam);
  const sinphi = Math.sin(phi);
  const cosphi = Math.cos(phi);
  lp.x = adjust_lon_default(
    Math.atan2(
      cosphi * Math.sin(lam),
      self2.sphip * cosphi * coslam + self2.cphip * sinphi
    ) + self2.lamp
  );
  lp.y = Math.asin(
    self2.sphip * sinphi - self2.cphip * cosphi * coslam
  );
  const result = self2.obliqueProjection.forward(lp);
  if (self2.isIdentity) {
    result.x *= R2D;
    result.y *= R2D;
  }
  return result;
}
function forwardTransverse(self2, lp) {
  let { x: lam, y: phi } = lp;
  lam = adjust_lon_default(lam - self2.long0, self2.over);
  const cosphi = Math.cos(phi);
  const coslam = Math.cos(lam);
  lp.x = adjust_lon_default(
    Math.atan2(
      cosphi * Math.sin(lam),
      Math.sin(phi)
    ) + self2.lamp
  );
  lp.y = Math.asin(-1 * cosphi * coslam);
  const result = self2.obliqueProjection.forward(lp);
  if (self2.isIdentity) {
    result.x *= R2D;
    result.y *= R2D;
  }
  return result;
}
function inverseOblique(self2, lp) {
  if (self2.isIdentity) {
    lp.x *= D2R;
    lp.y *= D2R;
  }
  const innerLp = self2.obliqueProjection.inverse(lp);
  if (!innerLp) {
    return null;
  }
  let { x: lam, y: phi } = innerLp;
  if (lam < Number.MAX_VALUE) {
    lam -= self2.lamp;
    const coslam = Math.cos(lam);
    const sinphi = Math.sin(phi);
    const cosphi = Math.cos(phi);
    lp.x = Math.atan2(
      cosphi * Math.sin(lam),
      self2.sphip * cosphi * coslam - self2.cphip * sinphi
    );
    lp.y = Math.asin(
      self2.sphip * sinphi + self2.cphip * cosphi * coslam
    );
  }
  lp.x = adjust_lon_default(lp.x + self2.long0);
  return lp;
}
function inverseTransverse(self2, lp) {
  if (self2.isIdentity) {
    lp.x *= D2R;
    lp.y *= D2R;
  }
  const innerLp = self2.obliqueProjection.inverse(lp);
  if (!innerLp) {
    return null;
  }
  let { x: lam, y: phi } = innerLp;
  if (lam < Number.MAX_VALUE) {
    const cosphi = Math.cos(phi);
    lam -= self2.lamp;
    lp.x = Math.atan2(
      cosphi * Math.sin(lam),
      -1 * Math.sin(phi)
    );
    lp.y = Math.asin(
      cosphi * Math.cos(lam)
    );
  }
  lp.x = adjust_lon_default(lp.x + self2.long0);
  return lp;
}
var names39 = ["General Oblique Transformation", "General_Oblique_Transformation", "ob_tran"];
var ob_tran_default = {
  init: init38,
  forward: forward35,
  inverse: inverse35,
  names: names39
};

// node_modules/proj4/lib/projections/col_urban.js
function init39() {
  this.h = this.h || 0;
  var h0 = this.h / this.a;
  var sinphi0 = Math.sin(this.lat0);
  var nu0 = 1 / Math.sqrt(1 - this.es * sinphi0 * sinphi0);
  this.A = 1 + h0 / nu0;
  this.rho0 = (1 - this.es) / Math.pow(1 - this.es * sinphi0 * sinphi0, 1.5);
  this.B = Math.tan(this.lat0) / (2 * this.rho0 * nu0);
  this.C = 1 + h0;
  this.D = this.rho0 * (1 + h0 / (1 - this.es));
}
function forward36(p2) {
  var lam = adjust_lon_default(p2.x - this.long0, this.over);
  var phi = p2.y;
  var sinphi = Math.sin(phi);
  var nu = 1 / Math.sqrt(1 - this.es * sinphi * sinphi);
  var lamNuCosphi = lam * nu * Math.cos(phi);
  var sinphim = Math.sin(0.5 * (phi + this.lat0));
  var rhom = (1 - this.es) / Math.pow(1 - this.es * sinphim * sinphim, 1.5);
  var g2 = 1 + this.h / (this.a * rhom);
  p2.x = this.a * this.A * lamNuCosphi + this.x0;
  p2.y = this.a * g2 * this.rho0 * (phi - this.lat0 + this.B * lamNuCosphi * lamNuCosphi) + this.y0;
  return p2;
}
function inverse36(p2) {
  var x = (p2.x - this.x0) / this.a;
  var y2 = (p2.y - this.y0) / this.a;
  var phi = this.lat0 + y2 / this.D - this.B * (x / this.C) * (x / this.C);
  var sinphi = Math.sin(phi);
  var nu = 1 / Math.sqrt(1 - this.es * sinphi * sinphi);
  var lam = x / (this.C * nu * Math.cos(phi));
  p2.x = adjust_lon_default(lam + this.long0, this.over);
  p2.y = phi;
  return p2;
}
var names40 = ["Colombia Urban", "IGAC_Plano_Cartesiano", "col_urban"];
var col_urban_default = {
  init: init39,
  forward: forward36,
  inverse: inverse36,
  names: names40
};

// node_modules/proj4/projs.js
function projs_default(proj43) {
  proj43.Proj.projections.add(tmerc_default);
  proj43.Proj.projections.add(tmerc_approx_default);
  proj43.Proj.projections.add(etmerc_default);
  proj43.Proj.projections.add(utm_default);
  proj43.Proj.projections.add(sterea_default);
  proj43.Proj.projections.add(stere_default);
  proj43.Proj.projections.add(somerc_default);
  proj43.Proj.projections.add(omerc_default);
  proj43.Proj.projections.add(lcc_default);
  proj43.Proj.projections.add(krovak_default);
  proj43.Proj.projections.add(cass_default);
  proj43.Proj.projections.add(laea_default);
  proj43.Proj.projections.add(aea_default);
  proj43.Proj.projections.add(gnom_default);
  proj43.Proj.projections.add(cea_default);
  proj43.Proj.projections.add(labrd_default);
  proj43.Proj.projections.add(eqc_default);
  proj43.Proj.projections.add(poly_default);
  proj43.Proj.projections.add(nzmg_default);
  proj43.Proj.projections.add(mill_default);
  proj43.Proj.projections.add(sinu_default);
  proj43.Proj.projections.add(eck6_default);
  proj43.Proj.projections.add(moll_default);
  proj43.Proj.projections.add(eqdc_default);
  proj43.Proj.projections.add(vandg_default);
  proj43.Proj.projections.add(aeqd_default);
  proj43.Proj.projections.add(ortho_default);
  proj43.Proj.projections.add(qsc_default);
  proj43.Proj.projections.add(robin_default);
  proj43.Proj.projections.add(geocent_default);
  proj43.Proj.projections.add(tpers_default);
  proj43.Proj.projections.add(geos_default);
  proj43.Proj.projections.add(eqearth_default);
  proj43.Proj.projections.add(bonne_default);
  proj43.Proj.projections.add(ob_tran_default);
  proj43.Proj.projections.add(col_urban_default);
}

// node_modules/proj4/lib/index.js
var proj42 = Object.assign(core_default, {
  defaultDatum: "WGS84",
  Proj: Proj_default,
  WGS84: new Proj_default("WGS84"),
  Point: Point_default,
  toPoint: toPoint_default,
  defs: defs_default,
  nadgrid,
  transform,
  mgrs: mgrs_default,
  version: "__VERSION__"
});
projs_default(proj42);
var lib_default = proj42;

// src/shared.ts
var maxNodes = 2e3;
var maxCopies = 20;
var minDistance = 0.5;
var maxDistance = 200;
var defaults = {
  distance: 10,
  count: 1,
  side: "right",
  reverse: true,
  oneway: true,
  copyTags: true
};
function pathsOf(shape) {
  if (shape.kind === "area") return shape.polygons.flat();
  return shape.kind === "loop" ? shape.paths : [shape.path];
}
function counterclockwise(path) {
  const [x0, y0] = path[0];
  return path.slice(1).reduce((area, [x, y2], i2) => area + (path[i2][0] - x0) * (y2 - y0) - (path[i2][1] - y0) * (x - x0), 0) > 0;
}
function isLeftOffset(shape, side) {
  return side === "left" !== (shape.kind === "loop" && !counterclockwise(shape.paths[0]));
}
function validPath(path, closed, limit = maxNodes) {
  if (!Array.isArray(path) || path.length < (closed ? 4 : 2) || path.length > limit || !path.every(isPoint)) return false;
  const first = path[0];
  const last = path[path.length - 1];
  return (first[0] === last[0] && first[1] === last[1]) === closed;
}
function usesRightHandTraffic(markOneway, sourceOneway) {
  return markOneway && (!sourceOneway || ["no", "0", "false"].includes(sourceOneway));
}
function isPoint(value) {
  return Array.isArray(value) && value.length === 2 && Number.isFinite(value[0]) && Math.abs(value[0]) <= 180 && Number.isFinite(value[1]) && Math.abs(value[1]) <= 85.051129;
}
function errorMessage(error) {
  return error instanceof Error ? error.message : String(error);
}

// src/geometry.ts
async function loadGeometry(wasmUrl, binary) {
  const geos = await w(binary ? { wasmBinary: binary } : { wasmUrl });
  return (source2, settings2) => {
    const { count: count2, distance: distance2 } = settings2;
    if (!Number.isInteger(count2) || count2 < 1 || count2 > maxCopies) throw new Error(`\u5E73\u884C\u7EBF\u6570\u91CF\u987B\u4E3A 1\u2013${maxCopies} \u7684\u6574\u6570\u3002`);
    if (!Number.isFinite(distance2) || distance2 < minDistance || distance2 > maxDistance) throw new Error(`\u95F4\u8DDD\u987B\u5728 ${minDistance}\u2013${maxDistance} \u7C73\u4E4B\u95F4\u3002`);
    return source2.kind === "line" ? offsetLines(geos, source2.path, settings2).map((path) => ({ kind: "line", path })) : offsetArea(geos, source2, settings2);
  };
}
function offsetLines(geos, source2, settings2) {
  const { count: count2, distance: distance2, side, reverse } = settings2;
  if (!validPath(source2, false)) {
    throw new Error("\u539F\u7EBF\u987B\u4E3A 2\u20132000 \u4E2A\u8282\u70B9\u7684\u6709\u6548\u5F00\u653E\u6298\u7EBF\u3002");
  }
  const center = source2[Math.floor(source2.length / 2)];
  const projection = localProjection(center);
  const planar = [];
  let length = 0;
  for (const coord of source2) {
    if (Math.abs(coord[0] - center[0]) > 180) throw new Error("\u8BF7\u5148\u5728\u7ECF\u5EA6 180\xB0 \u5904\u5206\u6BB5\u3002");
    const point = projection.forward(coord);
    if (!point.every(Number.isFinite)) throw new Error("\u65E0\u6CD5\u6295\u5F71\u539F\u7EBF\u3002");
    const previous = planar.at(-1);
    if (previous) {
      const step = Math.hypot(point[0] - previous[0], point[1] - previous[1]);
      if (step < 0.01) continue;
      length += step;
    }
    planar.push(point);
  }
  if (planar.length < 2 || length > 3e4) throw new Error("\u8BF7\u4F7F\u7528\u957F\u5EA6\u5927\u4E8E\u96F6\u4E14\u4E0D\u8D85\u8FC7 30 \u516C\u91CC\u7684\u5355\u6761\u6298\u7EBF\u3002");
  const input = createLine(geos, planar);
  const geometries = [];
  const lines = [];
  try {
    if (!input || geos.GEOSisClosed(input) !== 0 || geos.GEOSisSimple(input) !== 1) {
      throw new Error("\u539F\u7EBF\u5B58\u5728\u81EA\u4EA4\u6216\u95ED\u5408\uFF0C\u8BF7\u5148\u8C03\u6574\u539F\u7EBF\u3002");
    }
    const normals = planar.slice(1).map(([x, y2], i2) => {
      const dx = x - planar[i2][0];
      const dy = y2 - planar[i2][1];
      const length2 = Math.hypot(dx, dy);
      return [-dy / length2, dx / length2];
    });
    const corners = planar.map((_2, index) => {
      if (index === 0) return normals[0];
      if (index === planar.length - 1) return normals[index - 1];
      const [ax, ay] = normals[index - 1];
      const [bx, by] = normals[index];
      const scale = 1 + ax * bx + ay * by;
      if (scale < 0.02) throw new Error("\u539F\u7EBF\u7684\u8F6C\u89D2\u8FC7\u6025\uFF0C\u8BF7\u5148\u8C03\u6574\u8F6C\u89D2\u6216\u5206\u6BB5\u3002");
      return [(ax + bx) / scale, (ay + by) / scale];
    });
    for (let index = 1; index <= count2; index++) {
      const signed = index * distance2 * (side === "left" ? 1 : -1);
      try {
        const offset = planar.map(([x, y2], i2) => [x + signed * corners[i2][0], y2 + signed * corners[i2][1]]);
        if (normals.some(([nx, ny], i2) => {
          const dx = offset[i2 + 1][0] - offset[i2][0];
          const dy = offset[i2 + 1][1] - offset[i2][1];
          return dx * ny - dy * nx < 0.01;
        })) throw new Error("\u504F\u79FB\u95F4\u8DDD\u8D85\u8FC7\u5F2F\u9053\u53EF\u7528\u7A7A\u95F4\u3002\u8BF7\u51CF\u5C0F\u95F4\u8DDD\u3001\u6362\u8FB9\u6216\u5206\u6BB5\u3002");
        const output = createLine(geos, offset);
        if (output) geometries.push(output);
        if (!output || geos.GEOSisClosed(output) !== 0 || geos.GEOSisSimple(output) !== 1 || geos.GEOSIntersects(input, output) !== 0 || geometries.slice(0, -1).some((other) => geos.GEOSIntersects(other, output) !== 0)) {
          throw new Error("\u65E0\u6CD5\u5F97\u5230\u4E92\u4E0D\u76F8\u4EA4\u7684\u5F00\u653E\u6298\u7EBF\u3002\u8BF7\u51CF\u5C11\u6570\u91CF\u3001\u51CF\u5C0F\u95F4\u8DDD\u3001\u6362\u8FB9\u6216\u5206\u6BB5\u3002");
        }
        const points = unproject(offset, projection);
        lines.push(reverse ? points.reverse() : points);
      } catch (error) {
        throw new Error(count2 > 1 ? `\u7B2C ${index} \u6761\u5E73\u884C\u7EBF\uFF1A${errorMessage(error)}` : errorMessage(error));
      }
    }
    return lines;
  } finally {
    for (const geometry of geometries) geos.GEOSGeom_destroy(geometry);
    if (input) geos.GEOSGeom_destroy(input);
  }
}
function localProjection([longitude, latitude]) {
  return lib_default("EPSG:4326", `+proj=tmerc +lat_0=${latitude} +lon_0=${longitude} +datum=WGS84 +units=m +k=1`);
}
function unproject(points, projection) {
  const coords = points.map((point) => projection.inverse(point));
  if (!coords.every(isPoint) || coords.some((point, i2) => i2 > 0 && Math.abs(point[0] - coords[i2 - 1][0]) > 180)) {
    throw new Error("\u504F\u79FB\u7ED3\u679C\u8D85\u51FA\u4E86\u7F16\u8F91\u5668\u53EF\u8868\u793A\u7684\u5730\u56FE\u8303\u56F4\u3002");
  }
  return coords;
}
function offsetArea(geos, source2, settings2) {
  const rings = pathsOf(source2);
  if (!rings.length || !rings.every((ring) => validPath(ring, true, Infinity))) throw new Error("\u9762\u6216\u95ED\u5408\u7EBF\u7684\u8FB9\u754C\u4E0D\u5B8C\u6574\u3002");
  const center = rings[0][0];
  const projection = localProjection(center);
  const polygons = source2.kind === "area" ? source2.polygons : source2.paths.map((ring) => [ring]);
  const projected = polygons.map((polygon) => polygon.map((ring) => ring.map((point) => {
    if (Math.abs(point[0] - center[0]) > 180) throw new Error("\u8BF7\u5148\u5728\u7ECF\u5EA6 180\xB0 \u5904\u5206\u6BB5\u3002");
    const projectedPoint = projection.forward(point);
    if (!projectedPoint.every(Number.isFinite)) throw new Error("\u65E0\u6CD5\u6295\u5F71\u8FB9\u754C\u3002");
    return projectedPoint;
  })));
  const wkt = `MULTIPOLYGON (${projected.map((polygon) => `(${polygon.map((ring) => `(${ring.map(([x, y2]) => `${x} ${y2}`).join(",")})`).join(",")})`).join(",")})`;
  const encoded = new TextEncoder().encode(wkt);
  const pointer = geos.Module._malloc(encoded.length + 1);
  if (!pointer) throw new Error("\u65E0\u6CD5\u5206\u914D\u8FB9\u754C\u5750\u6807\u3002");
  const reader = geos.GEOSWKTReader_create();
  let input = 0;
  try {
    geos.Module.HEAPU8.set(encoded, pointer);
    geos.Module.HEAPU8[pointer + encoded.length] = 0;
    input = geos.GEOSWKTReader_read(reader, pointer);
    if (!input || geos.GEOSisValid(input) !== 1) throw new Error("\u539F\u8FB9\u754C\u5B58\u5728\u81EA\u4EA4\u6216\u65E0\u6548\u7684\u5185\u73AF\u3002");
    return Array.from({ length: settings2.count }, (_2, index) => {
      const distance2 = settings2.distance * (index + 1) * (settings2.side === "left" ? -1 : 1);
      const result = geos.GEOSBufferWithStyle(input, distance2, 1, 2, 2, 10);
      try {
        if (!result || geos.GEOSisEmpty(result) !== 0) throw new Error("\u504F\u79FB\u540E\u8FB9\u754C\u6D88\u5931\uFF0C\u8BF7\u8C03\u5C0F\u95F4\u8DDD\u6216\u6570\u91CF\u3002");
        const polygons2 = readPolygons(geos, result).map((polygon) => polygon.map((ring) => unproject(ring, projection)));
        if (source2.kind === "area") return { kind: "area", polygons: polygons2 };
        const ccw = counterclockwise(source2.paths[0]) !== settings2.reverse;
        return { kind: "loop", paths: polygons2.flat().map((ring) => counterclockwise(ring) === ccw ? ring : ring.reverse()) };
      } finally {
        if (result) geos.GEOSGeom_destroy(result);
      }
    });
  } finally {
    if (input) geos.GEOSGeom_destroy(input);
    geos.GEOSWKTReader_destroy(reader);
    geos.Module._free(pointer);
  }
}
function readPolygons(geos, result) {
  const type = geos.GEOSGeomTypeId(result);
  const polygons = type === 3 ? [result] : type === 6 ? Array.from({ length: geos.GEOSGetNumGeometries(result) }, (_2, i2) => geos.GEOSGetGeometryN(result, i2)) : [];
  if (!polygons.length) throw new Error("\u504F\u79FB\u672A\u5F97\u5230\u6709\u6548\u8FB9\u754C\u3002");
  const size = geos.Module._malloc(4);
  if (!size) throw new Error("\u65E0\u6CD5\u8BFB\u53D6\u8FB9\u754C\u5750\u6807\u3002");
  try {
    return polygons.map((polygon) => {
      const rings = [geos.GEOSGetExteriorRing(polygon)];
      for (let i2 = 0; i2 < geos.GEOSGetNumInteriorRings(polygon); i2++) rings.push(geos.GEOSGetInteriorRingN(polygon, i2));
      return rings.map((ring) => {
        const sequence = geos.GEOSGeom_getCoordSeq(ring);
        if (!sequence || !geos.GEOSCoordSeq_getSize(sequence, size)) throw new Error("\u65E0\u6CD5\u8BFB\u53D6\u8FB9\u754C\u5750\u6807\u3002");
        const count2 = geos.Module.HEAPU32[size / 4];
        if (count2 < 4 || count2 > maxNodes) throw new Error("\u751F\u6210\u7684\u8FB9\u754C\u8D85\u8FC7\u5355\u6761\u7EBF\u7684\u8282\u70B9\u4E0A\u9650\uFF0C\u8BF7\u5206\u5272\u539F\u9762\u6216\u7F29\u5C0F\u504F\u79FB\u3002");
        const coords = geos.Module._malloc(count2 * 16);
        if (!coords) throw new Error("\u65E0\u6CD5\u8BFB\u53D6\u8FB9\u754C\u5750\u6807\u3002");
        try {
          if (!geos.GEOSCoordSeq_copyToBuffer(sequence, coords, 0, 0)) throw new Error("\u65E0\u6CD5\u8BFB\u53D6\u8FB9\u754C\u5750\u6807\u3002");
          return Array.from({ length: count2 }, (_2, i2) => [geos.Module.HEAPF64[coords / 8 + i2 * 2], geos.Module.HEAPF64[coords / 8 + i2 * 2 + 1]]);
        } finally {
          geos.Module._free(coords);
        }
      });
    });
  } finally {
    geos.Module._free(size);
  }
}
function createLine(geos, points) {
  const sequence = geos.GEOSCoordSeq_create(points.length, 2);
  if (!sequence) throw new Error("\u65E0\u6CD5\u5206\u914D\u6298\u7EBF\u5750\u6807\u3002");
  for (const [index, [x, y2]] of points.entries()) {
    if (!geos.GEOSCoordSeq_setXY(sequence, index, x, y2)) {
      geos.GEOSCoordSeq_destroy(sequence);
      throw new Error("\u65E0\u6CD5\u5199\u5165\u6298\u7EBF\u5750\u6807\u3002");
    }
  }
  return geos.GEOSGeom_createLineString(sequence);
}

// src/popup.ts
var token = new URL(location.href).searchParams.get("session");
var form = document.querySelector("#settings");
var distance = document.querySelector("#distance");
var count = document.querySelector("#count");
var oneway = document.querySelector("#oneway");
var onewayRow = document.querySelector("#oneway-row");
var onewayLabel = document.querySelector("#oneway-label");
var direction = document.querySelector("#direction");
var copyTags = document.querySelector("#copy-tags");
var status = document.querySelector("#status");
var commit = document.querySelector("#commit");
var cancel = document.querySelector("#cancel");
var solver = loadGeometry(chrome.runtime.getURL("geos.wasm"));
var source;
var revision = 0;
var previewRevision = -1;
var timer;
var saving = false;
function show(message, error = false) {
  status.textContent = message;
  status.toggleAttribute("data-error", error);
  status.hidden = !message;
}
async function call(op, payload) {
  const result = await chrome.runtime.sendMessage({ type: "popup", token, op, payload });
  if (!result?.ok) throw new Error(result?.error ?? "\u5931\u53BB\u4E0E iD \u5730\u56FE\u7684\u8FDE\u63A5\u3002");
  return result.value;
}
function settings() {
  const data = new FormData(form);
  return {
    distance: distance.valueAsNumber,
    count: count.valueAsNumber,
    side: data.get("side") === "left" ? "left" : "right",
    reverse: data.get("direction") === "reverse",
    oneway: !!source?.road && oneway.checked,
    copyTags: copyTags.checked
  };
}
async function render(current) {
  if (!source) return;
  const chosen = settings();
  const autoDirection = usesRightHandTraffic(chosen.oneway, source.oneway);
  direction.hidden = source.shape.kind === "area" || autoDirection;
  try {
    const offset = await solver;
    if (current !== revision) return;
    const reverseTraffic = source.oneway === "-1" && source.road;
    const reverseCopyTraffic = reverseTraffic && chosen.copyTags;
    const reverse = autoDirection ? isLeftOffset(source.shape, chosen.side) : chosen.reverse !== reverseTraffic !== reverseCopyTraffic;
    const copies = offset(source.shape, { ...chosen, reverse });
    await call("preview", { revision: current, copies, side: chosen.side, oneway: chosen.oneway, copyTags: chosen.copyTags });
    if (current !== revision) return;
    previewRevision = current;
    commit.disabled = false;
    show("");
  } catch (error) {
    if (current !== revision) return;
    await call("clear", { revision: current }).catch(() => void 0);
    if (current === revision) show(errorMessage(error), true);
  }
}
form.addEventListener("input", () => {
  onewayLabel.textContent = count.valueAsNumber > 1 ? "\u5C06\u539F\u7EBF\u548C\u6240\u6709\u5E73\u884C\u7EBF\u6807\u4E3A\u5355\u884C\u9053\u8DEF" : "\u5C06\u4E24\u6761\u7EBF\u6807\u4E3A\u5355\u884C\u9053\u8DEF";
  const current = ++revision;
  commit.disabled = true;
  clearTimeout(timer);
  timer = window.setTimeout(() => {
    void render(current);
  }, 90);
});
oneway.addEventListener("change", () => {
  void chrome.storage.local.set({ markOneway: oneway.checked }).catch(() => void 0);
});
copyTags.addEventListener("change", () => {
  void chrome.storage.local.set({ copyTags: copyTags.checked }).catch(() => void 0);
});
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (saving || previewRevision !== revision || commit.disabled) return;
  saving = true;
  commit.disabled = true;
  const chosen = settings();
  const inputs = [...form.querySelectorAll("input")];
  for (const input of inputs) input.disabled = true;
  cancel.disabled = true;
  show("\u6B63\u5728\u6DFB\u52A0\u5230 iD\u2026");
  try {
    await call("commit", { revision });
    await chrome.storage.local.set({ preferred: { distance: chosen.distance, side: chosen.side, reverse: chosen.reverse } }).catch(() => void 0);
    await dismiss();
  } catch (error) {
    for (const input of inputs) input.disabled = false;
    cancel.disabled = false;
    saving = false;
    commit.disabled = false;
    show(errorMessage(error), true);
  }
});
function close() {
  if (!saving) void dismiss();
}
const dismiss = connectPanel("parallel", token, close);
cancel.addEventListener("click", close);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") close();
});
void (async () => {
  try {
    const [{ preferred, markOneway, copyTags: savedTags, copyHighway }, session] = await Promise.all([
      chrome.storage.local.get(["preferred", "markOneway", "copyTags", "copyHighway"]),
      call("get"),
      solver
    ]);
    source = session;
    const chosen = { ...defaults, ...preferred };
    distance.value = String(chosen.distance);
    count.value = String(defaults.count);
    form.querySelector(`[name=side][value=${chosen.side === "left" ? "left" : "right"}]`).checked = true;
    form.querySelector(`[name=direction][value=${chosen.reverse ? "reverse" : "same"}]`).checked = true;
    oneway.checked = typeof markOneway === "boolean" ? markOneway : defaults.oneway;
    onewayRow.hidden = !source.road;
    const saved = savedTags ?? copyHighway;
    copyTags.checked = typeof saved === "boolean" ? saved : defaults.copyTags;
    if (source.shape.kind !== "line") {
      document.querySelector("#side-left").textContent = "\u5411\u5185";
      document.querySelector("#side-right").textContent = "\u5411\u5916";
    }
    if (source.shape.kind === "area") document.querySelector("label[for=count]").textContent = "\u526F\u672C\u6570\u91CF";
    await render(++revision);
  } catch (error) {
    show(errorMessage(error), true);
  }
})();
