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

const maxNodes=2000;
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
export {w as init,readPolygons};
