import{C as e,S as t}from"./magqhlmq.js";import{Dn as n,En as r,Nt as i,On as a,S as o,Tn as s,bt as c,d as l,dn as u,h as d,it as f,m as p,n as m,r as h,xt as g,yt as _}from"./lz85tjji.js";import{t as v}from"./fpabln2x.js";e();var y=[`Recast`,`Detour`,`DetourNavMeshBuilder`,`DetourTileCacheBuilder`,`NavMeshImporter`,`NavMeshExporter`,`CrowdUtils`,`ChunkyTriMeshUtils`,`RecastDebugDraw`,`DetourDebugDraw`],b=[`rcConfig`,`rcContext`,`dtNavMeshParams`,`dtNavMeshCreateParams`,`RecastLinearAllocator`,`RecastFastLZCompressor`,`rcChunkyTriMesh`,`dtTileCacheParams`,`dtTileCacheLayerHeader`,`Vec3`,`BoolRef`,`IntRef`,`UnsignedIntRef`,`UnsignedCharRef`,`UnsignedShortRef`,`FloatRef`,`IntArray`,`UnsignedIntArray`,`UnsignedCharArray`,`UnsignedShortArray`,`FloatArray`],x={isNull:e=>x.Module.getPointer(e)===0,destroy:e=>{x.Module.destroy(e)}},S={},C=async e=>{if(x.Module===void 0){if(e)x.Module=await e();else{let e=(await t(async()=>{let{default:e}=await __flowersImportRetry(`./f9q6nxuz.js`);return{default:e}},[])).default;x.Module=await e()}for(let e of y)x[e]=new x.Module[e];for(let e of b)x[e]=x.Module[e];S.RC_BORDER_REG=x.Recast.BORDER_REG,S.RC_MULTIPLE_REGS=x.Recast.MULTIPLE_REGS,S.RC_BORDER_VERTEX=x.Recast.BORDER_VERTEX,S.RC_AREA_BORDER=x.Recast.AREA_BORDER,S.RC_CONTOUR_REG_MASK=x.Recast.CONTOUR_REG_MASK,S.RC_MESH_NULL_IDX=x.Recast.MESH_NULL_IDX,S.RC_NULL_AREA=x.Recast.NULL_AREA,S.RC_WALKABLE_AREA=x.Recast.WALKABLE_AREA,S.RC_NOT_CONNECTED=x.Recast.NOT_CONNECTED,S.RC_CONTOUR_TESS_WALL_EDGES=x.Module.RC_CONTOUR_TESS_WALL_EDGES,S.RC_CONTOUR_TESS_AREA_EDGES=x.Module.RC_CONTOUR_TESS_AREA_EDGES,S.RC_LOG_PROGRESS=x.Module.RC_LOG_PROGRESS,S.RC_LOG_WARNING=x.Module.RC_LOG_WARNING,S.RC_LOG_ERROR=x.Module.RC_LOG_ERROR,S.RC_TIMER_TOTAL=x.Module.RC_TIMER_TOTAL,S.RC_TIMER_TEMP=x.Module.RC_TIMER_TEMP,S.RC_TIMER_RASTERIZE_TRIANGLES=x.Module.RC_TIMER_RASTERIZE_TRIANGLES,S.RC_TIMER_BUILD_COMPACTHEIGHTFIELD=x.Module.RC_TIMER_BUILD_COMPACTHEIGHTFIELD,S.RC_TIMER_BUILD_CONTOURS=x.Module.RC_TIMER_BUILD_CONTOURS,S.RC_TIMER_BUILD_CONTOURS_TRACE=x.Module.RC_TIMER_BUILD_CONTOURS_TRACE,S.RC_TIMER_BUILD_CONTOURS_SIMPLIFY=x.Module.RC_TIMER_BUILD_CONTOURS_SIMPLIFY,S.RC_TIMER_FILTER_BORDER=x.Module.RC_TIMER_FILTER_BORDER,S.RC_TIMER_FILTER_WALKABLE=x.Module.RC_TIMER_FILTER_WALKABLE,S.RC_TIMER_MEDIAN_AREA=x.Module.RC_TIMER_MEDIAN_AREA,S.RC_TIMER_FILTER_LOW_OBSTACLES=x.Module.RC_TIMER_FILTER_LOW_OBSTACLES,S.RC_TIMER_BUILD_POLYMESH=x.Module.RC_TIMER_BUILD_POLYMESH,S.RC_TIMER_MERGE_POLYMESH=x.Module.RC_TIMER_MERGE_POLYMESH,S.RC_TIMER_ERODE_AREA=x.Module.RC_TIMER_ERODE_AREA,S.RC_TIMER_MARK_BOX_AREA=x.Module.RC_TIMER_MARK_BOX_AREA,S.RC_TIMER_MARK_CYLINDER_AREA=x.Module.RC_TIMER_MARK_CYLINDER_AREA,S.RC_TIMER_MARK_CONVEXPOLY_AREA=x.Module.RC_TIMER_MARK_CONVEXPOLY_AREA,S.RC_TIMER_BUILD_DISTANCEFIELD=x.Module.RC_TIMER_BUILD_DISTANCEFIELD,S.RC_TIMER_BUILD_DISTANCEFIELD_DIST=x.Module.RC_TIMER_BUILD_DISTANCEFIELD_DIST,S.RC_TIMER_BUILD_DISTANCEFIELD_BLUR=x.Module.RC_TIMER_BUILD_DISTANCEFIELD_BLUR,S.RC_TIMER_BUILD_REGIONS=x.Module.RC_TIMER_BUILD_REGIONS,S.RC_TIMER_BUILD_REGIONS_WATERSHED=x.Module.RC_TIMER_BUILD_REGIONS_WATERSHED,S.RC_TIMER_BUILD_REGIONS_EXPAND=x.Module.RC_TIMER_BUILD_REGIONS_EXPAND,S.RC_TIMER_BUILD_REGIONS_FLOOD=x.Module.RC_TIMER_BUILD_REGIONS_FLOOD,S.RC_TIMER_BUILD_REGIONS_FILTER=x.Module.RC_TIMER_BUILD_REGIONS_FILTER,S.RC_TIMER_BUILD_LAYERS=x.Module.RC_TIMER_BUILD_LAYERS,S.RC_TIMER_BUILD_POLYMESHDETAIL=x.Module.RC_TIMER_BUILD_POLYMESHDETAIL,S.RC_TIMER_MERGE_POLYMESHDETAIL=x.Module.RC_TIMER_MERGE_POLYMESHDETAIL,S.RC_MAX_TIMERS=x.Module.RC_MAX_TIMERS,x.Detour.FAILURE,x.Detour.SUCCESS,x.Detour.IN_PROGRESS,x.Detour.STATUS_DETAIL_MASK,x.Detour.WRONG_MAGIC,x.Detour.WRONG_VERSION,x.Detour.OUT_OF_MEMORY,x.Detour.INVALID_PARAM,x.Detour.BUFFER_TOO_SMALL,x.Detour.OUT_OF_NODES,x.Detour.PARTIAL_RESULT,x.Detour.ALREADY_OCCUPIED,x.Detour.VERTS_PER_POLYGON,x.Detour.NAVMESH_MAGIC,x.Detour.NAVMESH_VERSION,x.Detour.NAVMESH_STATE_MAGIC,x.Detour.NAVMESH_STATE_VERSION,x.Detour.TILECACHE_MAGIC,x.Detour.TILECACHE_VERSION,x.Detour.TILECACHE_NULL_AREA,x.Detour.TILECACHE_WALKABLE_AREA,x.Detour.TILECACHE_NULL_IDX,x.Detour.NULL_LINK,x.Detour.NULL_LINK,x.Detour.EXT_LINK,x.Detour.OFFMESH_CON_BIDIR,x.Module.DT_STRAIGHTPATH_START,x.Module.DT_STRAIGHTPATH_END,x.Module.DT_STRAIGHTPATH_OFFMESH_CONNECTION,x.Module.DT_STRAIGHTPATH_AREA_CROSSINGS,x.Module.DT_STRAIGHTPATH_ALL_CROSSINGS,x.Module.DT_FINDPATH_ANY_ANGLE,x.Module.DT_RAYCAST_USE_COSTS,x.Module.DT_CROWDAGENT_STATE_INVALID,x.Module.DT_CROWDAGENT_STATE_WALKING,x.Module.DT_CROWDAGENT_STATE_OFFMESH,x.Module.DT_CROWDAGENT_TARGET_NONE,x.Module.DT_CROWDAGENT_TARGET_FAILED,x.Module.DT_CROWDAGENT_TARGET_VALID,x.Module.DT_CROWDAGENT_TARGET_REQUESTING,x.Module.DT_CROWDAGENT_TARGET_WAITING_FOR_QUEUE,x.Module.DT_CROWDAGENT_TARGET_WAITING_FOR_PATH,x.Module.DT_CROWDAGENT_TARGET_VELOCITY,x.Module.DT_COMPRESSEDTILE_FREE_DATA,x.Module.DT_TILE_FREE_DATA}},w=class{get size(){return this.raw.size}constructor(e){this.raw=e}get(e){return this.raw.get(e)}set(e,t){this.raw.set(e,t)}resize(e){this.raw.resize(e)}copy(e){this.raw.resize(e.length),this.getHeapView().set(e)}destroy(){x.destroy(this.raw)}getHeapView(){let e=this.getHeap();return new this.typedArrayClass(e.buffer,this.raw.getDataPointer(),this.size)}toTypedArray(){let e=this.getHeapView(),t=new this.typedArrayClass(this.size);return t.set(e),t}},T=class extends w{constructor(e){super(e??new x.Module.IntArray),v(this,`typedArrayClass`,Int32Array)}getHeap(){return x.Module.HEAP32}static fromRaw(e){return new this(e)}},E=class extends w{constructor(e){super(e??new x.Module.UnsignedIntArray),v(this,`typedArrayClass`,Uint32Array)}getHeap(){return x.Module.HEAPU32}static fromRaw(e){return new this(e)}},D=class extends w{constructor(e){super(e??new x.Module.UnsignedCharArray),v(this,`typedArrayClass`,Uint8Array)}getHeap(){return x.Module.HEAPU8}static fromRaw(e){return new this(e)}},O=class extends w{constructor(e){super(e??new x.Module.FloatArray),v(this,`typedArrayClass`,Float32Array)}getHeap(){return x.Module.HEAPF32}static fromRaw(e){return new this(e)}},k=O,ee=T,te=D,A={toRaw:({x:e,y:t,z:n},r)=>r?(r.x=e,r.y=t,r.z=n,r):new x.Module.Vec3(e,t,n),fromRaw:e=>{let{x:t,y:n,z:r}=e;return{x:t,y:n,z:r}},fromArray:([e,t,n])=>({x:e,y:t,z:n}),toArray:({x:e,y:t,z:n})=>[e,t,n],lerp:(e,t,n,r={x:0,y:0,z:0})=>{r.x=e.x+(t.x-e.x)*n,r.y=e.y+(t.y-e.y)*n,r.z=e.z+(t.z-e.z)*n},copy:(e,t={x:0,y:0,z:0})=>{t.x=e.x,t.y=e.y,t.z=e.z}},j=(e,t)=>{let n=[];for(let r=0;r<t;r++)n.push(e(r));return n},M=e=>x.Detour.statusSucceed(e),ne=class{constructor(e){this.raw=e}vertBase(){return this.raw.vertBase}triBase(){return this.raw.triBase}vertCount(){return this.raw.vertCount}triCount(){return this.raw.triCount}},N=class{constructor(e){this.raw=e}ref(){return this.raw.ref}next(){return this.raw.next}edge(){return this.raw.edge}side(){return this.raw.side}bmin(){return this.raw.bmin}bmax(){return this.raw.bmax}},P=class{constructor(e){this.raw=e}bmin(){return A.fromArray(j((e=>this.raw.get_bmin(e)),3))}bmax(){return A.fromArray(j((e=>this.raw.get_bmax(e)),3))}i(){return this.raw.i}},F=class{constructor(e){this.raw=e}pos(e){return this.raw.get_pos(e)}rad(){return this.raw.rad}poly(){return this.raw.poly}flags(){return this.raw.flags}side(){return this.raw.side}userId(){return this.raw.userId}},re=class{constructor(e){this.raw=e}magic(){return this.raw.magic}version(){return this.raw.version}x(){return this.raw.x}y(){return this.raw.y}layer(){return this.raw.layer}userId(){return this.raw.userId}polyCount(){return this.raw.polyCount}vertCount(){return this.raw.vertCount}maxLinkCount(){return this.raw.maxLinkCount}detailMeshCount(){return this.raw.detailMeshCount}detailVertCount(){return this.raw.detailVertCount}detailTriCount(){return this.raw.detailTriCount}bvNodeCount(){return this.raw.bvNodeCount}offMeshConCount(){return this.raw.offMeshConCount}offMeshBase(){return this.raw.offMeshBase}walkableHeight(){return this.raw.walkableHeight}walkableRadius(){return this.raw.walkableRadius}walkableClimb(){return this.raw.walkableClimb}bmin(e){return this.raw.get_bmin(e)}bmax(e){return this.raw.get_bmax(e)}bvQuantFactor(){return this.raw.bvQuantFactor}},I=class{constructor(e){this.raw=e}firstLink(){return this.raw.firstLink}verts(e){return this.raw.get_verts(e)}neis(e){return this.raw.get_neis(e)}flags(){return this.raw.flags}vertCount(){return this.raw.vertCount}areaAndType(){return this.raw.get_areaAndtype()}getType(){return this.raw.getType()}},L=class e{constructor(e){this.raw=e}salt(){return this.raw.salt}linksFreeList(){return this.raw.linksFreeList}header(){return x.isNull(this.raw.header)?null:new re(this.raw.header)}polys(e){return new I(this.raw.get_polys(e))}verts(e){return this.raw.get_verts(e)}links(e){return new N(this.raw.get_links(e))}detailMeshes(e){return new ne(this.raw.get_detailMeshes(e))}detailVerts(e){return this.raw.get_detailVerts(e)}detailTris(e){return this.raw.get_detailTris(e)}bvTree(e){return new P(this.raw.get_bvTree(e))}offMeshCons(e){return new F(this.raw.get_offMeshCons(e))}data(e){return this.raw.get_data(e)}dataSize(){return this.raw.dataSize}flags(){return this.raw.flags}next(){return new e(this.raw.next)}},ie=e=>{let t=x.DetourNavMeshBuilder.createNavMeshData(e.raw);return{success:t.success,navMeshData:D.fromRaw(t.navMeshData)}},ae=class{constructor(e){this.raw=e??new x.Module.dtNavMeshCreateParams}setPolyMeshCreateParams(e){x.DetourNavMeshBuilder.setPolyMeshCreateParams(this.raw,e.raw)}setPolyMeshDetailCreateParams(e){x.DetourNavMeshBuilder.setPolyMeshDetailCreateParams(this.raw,e.raw)}setOffMeshConnections(e){if(e.length<=0)return;let t=[],n=[],r=[],i=[],a=[],o=[];for(let s=0;s<e.length;s++){let c=e[s];t.push(c.startPosition.x,c.startPosition.y,c.startPosition.z),t.push(c.endPosition.x,c.endPosition.y,c.endPosition.z),n.push(c.radius),r.push(+!!c.bidirectional),i.push(c.area??0),a.push(c.flags??1),o.push(c.userId??1e3+s)}x.DetourNavMeshBuilder.setOffMeshConnections(this.raw,e.length,t,n,r,i,a,o)}verts(e){return this.raw.get_verts(e)}setVerts(e,t){this.raw.set_verts(e,t)}vertCount(){return this.raw.vertCount}polys(e){return this.raw.get_polys(e)}setPolys(e,t){this.raw.set_polys(e,t)}polyAreas(e){return this.raw.get_polyAreas(e)}setPolyAreas(e,t){this.raw.set_polyAreas(e,t)}polyFlags(e){return this.raw.get_polyFlags(e)}setPolyFlags(e,t){this.raw.set_polyFlags(e,t)}polyCount(){return this.raw.polyCount}nvp(){return this.raw.nvp}setNvp(e){this.raw.nvp=e}detailMeshes(e){return this.raw.get_detailMeshes(e)}setDetailMeshes(e,t){this.raw.set_detailMeshes(e,t)}detailVerts(e){return this.raw.get_detailVerts(e)}setDetailVerts(e,t){this.raw.set_detailVerts(e,t)}detailVertsCount(){return this.raw.detailVertsCount}detailTris(e){return this.raw.get_detailTris(e)}setDetailTris(e,t){this.raw.set_detailTris(e,t)}detailTriCount(){return this.raw.detailTriCount}offMeshConVerts(e){return this.raw.get_offMeshConVerts(e)}offMeshConRad(e){return this.raw.get_offMeshConRad(e)}offMeshConDir(e){return this.raw.get_offMeshConDir(e)}offMeshConAreas(e){return this.raw.get_offMeshConAreas(e)}offMeshConFlags(e){return this.raw.get_offMeshConFlags(e)}offMeshConUserID(e){return this.raw.get_offMeshConUserID(e)}offMeshConCount(){return this.raw.offMeshConCount}userId(){return this.raw.userId}tileX(){return this.raw.tileX}setTileX(e){this.raw.tileX=e}tileY(){return this.raw.tileY}setTileY(e){this.raw.tileY=e}tileLayer(){return this.raw.tileLayer}setTileLayer(e){this.raw.tileLayer=e}boundsMin(){return j((e=>this.raw.get_bmin(e)),3)}setBoundsMin(e){this.raw.set_bmin(0,e[0]),this.raw.set_bmin(1,e[1]),this.raw.set_bmin(2,e[2])}boundsMax(){return j((e=>this.raw.get_bmax(e)),3)}setBoundsMax(e){this.raw.set_bmax(0,e[0]),this.raw.set_bmax(1,e[1]),this.raw.set_bmax(2,e[2])}walkableHeight(){return this.raw.walkableHeight}setWalkableHeight(e){this.raw.walkableHeight=e}walkableRadius(){return this.raw.walkableRadius}setWalkableRadius(e){this.raw.walkableRadius=e}walkableClimb(){return this.raw.walkableClimb}setWalkableClimb(e){this.raw.walkableClimb=e}cellSize(){return this.raw.cs}setCellSize(e){this.raw.cs=e}cellHeight(){return this.raw.ch}setCellHeight(e){this.raw.ch=e}buildBvTree(){return this.raw.buildBvTree}setBuildBvTree(e){this.raw.buildBvTree=e}},R=class{get includeFlags(){return this.raw.getIncludeFlags()}set includeFlags(e){this.raw.setIncludeFlags(e)}get excludeFlags(){return this.raw.getExcludeFlags()}set excludeFlags(e){this.raw.setExcludeFlags(e)}constructor(e){this.raw=e??new x.Module.dtQueryFilter}getAreaCost(e){return this.raw.getAreaCost(e)}setAreaCost(e,t){return this.raw.setAreaCost(e,t)}},z=class{constructor(e,t){v(this,`defaultQueryHalfExtents`,{x:1,y:1,z:1}),e instanceof x.Module.NavMeshQuery?this.raw=e:(this.raw=new x.Module.NavMeshQuery,this.raw.init(e.raw,(t==null?void 0:t.maxNodes)??2048)),t!=null&&t.defaultQueryFilter?this.defaultFilter=t.defaultQueryFilter:(this.defaultFilter=new R,this.defaultFilter.includeFlags=65535,this.defaultFilter.excludeFlags=0)}findNearestPoly(e,t){var n;let r=new x.UnsignedIntRef,i=new x.Vec3,a=new x.BoolRef,o=this.raw.findNearestPoly(A.toArray(e),A.toArray((t==null?void 0:t.halfExtents)??this.defaultQueryHalfExtents),(t==null||(n=t.filter)==null?void 0:n.raw)??this.defaultFilter.raw,r,i,a),s=A.fromRaw(i);x.destroy(i);let c=r.value;x.destroy(r);let l=a.value;return x.destroy(a),{success:M(o),status:o,nearestRef:c,nearestPoint:s,isOverPoly:l}}findPolysAroundCircle(e,t,n,r){let i=(r==null?void 0:r.filter)??this.defaultFilter,a=(r==null?void 0:r.maxPolys)??256,o=new E,s=new E,c=new O;o.resize(a),s.resize(a),c.resize(a);let l=new x.IntRef,u=this.raw.findPolysAroundCircle(e,A.toArray(t),n,i.raw,o.raw,s.raw,c.raw,l,a),d=[...o.getHeapView()];o.destroy();let f=[...s.getHeapView()];s.destroy();let p=[...c.getHeapView()];c.destroy();let m=l.value;return x.destroy(l),{success:M(u),status:u,resultRefs:d,resultParents:f,resultCost:p,resultCount:m}}queryPolygons(e,t,n){let r=(n==null?void 0:n.filter)??this.defaultFilter,i=(n==null?void 0:n.maxPolys)??256,a=new E;a.resize(i);let o=new x.IntRef,s=this.raw.queryPolygons(A.toArray(e),A.toArray(t),r.raw,a.raw,o,i),c=o.value;x.destroy(o);let l=[...a.getHeapView()];return a.destroy(),{success:M(s),status:s,polyRefs:l,polyCount:c}}closestPointOnPoly(e,t){let n=new x.Vec3,r=new x.BoolRef,i=this.raw.closestPointOnPoly(e,A.toArray(t),n,r),a=A.fromRaw(n);x.destroy(n);let o=r.value;return x.destroy(r),{success:M(i),status:i,closestPoint:a,isPointOverPoly:o}}findClosestPoint(e,t){let n=(t==null?void 0:t.filter)??this.defaultFilter,r=(t==null?void 0:t.halfExtents)??this.defaultQueryHalfExtents,i=new x.UnsignedIntRef,a=new x.Vec3,o=new x.BoolRef,s=this.raw.findClosestPoint(A.toArray(e),A.toArray(r),n.raw,i,a,o),c=i.value;x.destroy(i);let l=A.fromRaw(a);x.destroy(a);let u=o.value;return x.destroy(o),{success:M(s),status:s,polyRef:c,point:l,isPointOverPoly:u}}findRandomPointAroundCircle(e,t,n){let r=(n==null?void 0:n.filter)??this.defaultFilter,i=(n==null?void 0:n.halfExtents)??this.defaultQueryHalfExtents,a;if(n!=null&&n.startRef)a=n.startRef;else{let t=this.findNearestPoly(e,{filter:r,halfExtents:i});if(!t.success)return{success:!1,status:t.status,randomPolyRef:0,randomPoint:{x:0,y:0,z:0}};a=t.nearestRef}let o=new x.UnsignedIntRef,s=new x.Vec3,c=this.raw.findRandomPointAroundCircle(a,A.toArray(e),t,r.raw,o,s),l=o.value;x.destroy(o);let u=A.fromRaw(s);return x.destroy(s),{success:M(c),status:c,randomPolyRef:l,randomPoint:u}}moveAlongSurface(e,t,n,r){var i;let a=(r==null?void 0:r.maxVisitedSize)??256,o=new x.Vec3,s=new E,c=(r==null||(i=r.filter)==null?void 0:i.raw)??this.defaultFilter.raw,l=this.raw.moveAlongSurface(e,A.toArray(t),A.toArray(n),c,o,s.raw,a),u=A.fromRaw(o);x.destroy(o);let d=[...s.getHeapView()];return s.destroy(),{success:M(l),status:l,resultPosition:u,visited:d}}findRandomPoint(e){var t;let n=new x.UnsignedIntRef,r=new x.Vec3,i=this.raw.findRandomPoint((e==null||(t=e.filter)==null?void 0:t.raw)??this.defaultFilter.raw,n,r),a=n.value;x.destroy(n);let o=A.fromRaw(r);return x.destroy(r),{success:M(i),status:i,randomPolyRef:a,randomPoint:o}}getPolyHeight(e,t){let n=new x.FloatRef,r=this.raw.getPolyHeight(e,A.toArray(t),n),i=n.value;return x.destroy(n),{success:M(r),status:r,height:i}}computePath(e,t,n){let r=(n==null?void 0:n.filter)??this.defaultFilter,i=(n==null?void 0:n.halfExtents)??this.defaultQueryHalfExtents,a=this.findNearestPoly(e,{filter:r,halfExtents:i});if(!a.success)return{success:!1,error:{name:`findNearestPoly for start position failed`,status:a.status},path:[]};let o=this.findNearestPoly(t,{filter:r,halfExtents:i});if(!o.success)return{success:!1,error:{name:`findNearestPoly for end position failed`,status:o.status},path:[]};let s=a.nearestRef,c=o.nearestRef,l=(n==null?void 0:n.maxPathPolys)??256,u=this.findPath(s,c,e,t,{filter:r,maxPathPolys:l});if(!u.success)return{success:!1,error:{name:`findPath unsuccessful`,status:u.status},path:[]};if(u.polys.size<=0)return{success:!1,error:{name:`no polygon path found`},path:[]};let d=u.polys.get(u.polys.size-1),f={x:t.x,y:t.y,z:t.z};if(d!==c){let e=this.closestPointOnPoly(d,t);if(!e.success)return{success:!1,error:{name:`no closest point on last polygon found`,status:e.status},path:[]};f=e.closestPoint}let p=n==null?void 0:n.maxStraightPathPoints,m=this.findStraightPath(e,f,u.polys,{maxStraightPathPoints:p});if(!m.success)return{success:!1,error:{name:`findStraightPath unsuccessful`,status:m.status},path:[]};let{straightPath:h,straightPathCount:g}=m,_=[];for(let e=0;e<g;e++)_.push({x:h.get(3*e),y:h.get(3*e+1),z:h.get(3*e+2)});return u.polys.destroy(),m.straightPath.destroy(),m.straightPathFlags.destroy(),m.straightPathRefs.destroy(),{success:!0,path:_}}findPath(e,t,n,r,i){let a=(i==null?void 0:i.filter)??this.defaultFilter,o=(i==null?void 0:i.maxPathPolys)??256,s=new E;s.resize(o);let c=this.raw.findPath(e,t,A.toArray(n),A.toArray(r),a.raw,s.raw,o);return{success:M(c),status:c,polys:s}}findStraightPath(e,t,n,r){let i=(r==null?void 0:r.maxStraightPathPoints)??256,a=(r==null?void 0:r.straightPathOptions)??0,o;Array.isArray(n)?(o=new E,o.copy(n)):o=n;let s=new O;s.resize(3*i);let c=new D;c.resize(i);let l=new E;l.resize(i);let u=new x.IntRef,d=this.raw.findStraightPath(A.toArray(e),A.toArray(t),o.raw,s.raw,c.raw,l.raw,u,i,a),f=u.value;return x.destroy(u),Array.isArray(n)&&o.destroy(),{success:M(d),status:d,straightPath:s,straightPathFlags:c,straightPathRefs:l,straightPathCount:f}}raycast(e,t,n,r){var i;let a=new x.Module.dtRaycastHit,o=(r==null?void 0:r.raycastOptions)??0,s=(r==null?void 0:r.prevRef)??0,c=(r==null||(i=r.filter)==null?void 0:i.raw)??this.defaultFilter.raw,l=this.raw.raycast(e,A.toArray(t),A.toArray(n),c,o,a,s),u={success:M(l),status:l,t:a.t,hitNormal:A.fromArray(j((e=>a.get_hitNormal(e)),3)),hitEdgeIndex:a.hitEdgeIndex,path:j((e=>a.get_path(e)),a.pathCount),maxPath:a.maxPath,pathCost:a.pathCost};return x.destroy(a),u}destroy(){this.raw.destroy()}},B={radius:.5,height:1,maxAcceleration:20,maxSpeed:6,collisionQueryRange:2.5,pathOptimizationRange:0,separationWeight:0,updateFlags:7,obstacleAvoidanceType:0,queryFilterType:0,userData:0},V=class{get radius(){return this.raw.params.radius}set radius(e){this.raw.params.radius=e}get height(){return this.raw.params.height}set height(e){this.raw.params.height=e}get maxAcceleration(){return this.raw.params.maxAcceleration}set maxAcceleration(e){this.raw.params.maxAcceleration=e}get maxSpeed(){return this.raw.params.maxSpeed}set maxSpeed(e){this.raw.params.maxSpeed=e}get collisionQueryRange(){return this.raw.params.collisionQueryRange}set collisionQueryRange(e){this.raw.params.collisionQueryRange=e}get pathOptimizationRange(){return this.raw.params.pathOptimizationRange}set pathOptimizationRange(e){this.raw.params.pathOptimizationRange=e}get separationWeight(){return this.raw.params.separationWeight}set separationWeight(e){this.raw.params.separationWeight=e}get updateFlags(){return this.raw.params.updateFlags}set updateFlags(e){this.raw.params.updateFlags=e}get obstacleAvoidanceType(){return this.raw.params.obstacleAvoidanceType}set obstacleAvoidanceType(e){this.raw.params.obstacleAvoidanceType=e}get queryFilterType(){return this.raw.params.queryFilterType}set queryFilterType(e){this.raw.params.queryFilterType=e}get userData(){return this.raw.params.userData}set userData(e){this.raw.params.userData=e}constructor(e,t){v(this,`interpolatedPosition`,{x:0,y:0,z:0}),this.crowd=e,this.agentIndex=t,this.raw=e.raw.getEditableAgent(t),this.interpolatedPosition=this.position()}requestMoveTarget(e){let{nearestPoint:t,nearestRef:n}=this.crowd.navMeshQuery.findNearestPoly(e,{halfExtents:this.crowd.navMeshQuery.defaultQueryHalfExtents,filter:this.crowd.navMeshQuery.defaultFilter});return this.crowd.raw.requestMoveTarget(this.agentIndex,n,A.toArray(t))}requestMoveVelocity(e){return this.crowd.raw.requestMoveVelocity(this.agentIndex,A.toArray(e))}resetMoveTarget(){this.crowd.raw.resetMoveTarget(this.agentIndex)}teleport(e){x.CrowdUtils.agentTeleport(this.crowd.raw,this.agentIndex,A.toArray(e),A.toArray(this.crowd.navMeshQuery.defaultQueryHalfExtents),this.crowd.navMeshQuery.defaultFilter.raw),A.copy(e,this.interpolatedPosition)}position(){return{x:this.raw.get_npos(0),y:this.raw.get_npos(1),z:this.raw.get_npos(2)}}velocity(){return{x:this.raw.get_vel(0),y:this.raw.get_vel(1),z:this.raw.get_vel(2)}}desiredVelocity(){return{x:this.raw.get_dvel(0),y:this.raw.get_dvel(1),z:this.raw.get_dvel(2)}}desiredVelocityObstacleAdjusted(){return{x:this.raw.get_nvel(0),y:this.raw.get_nvel(1),z:this.raw.get_nvel(2)}}state(){return this.raw.state}target(){return{x:this.raw.get_targetPos(0),y:this.raw.get_targetPos(1),z:this.raw.get_targetPos(2)}}nextTargetInPath(){return{x:this.raw.get_cornerVerts(0),y:this.raw.get_cornerVerts(1),z:this.raw.get_cornerVerts(2)}}corners(){let e=[];for(let t=0;t<this.raw.ncorners;t++)e.push({x:this.raw.get_cornerVerts(3*t),y:this.raw.get_cornerVerts(3*t+1),z:this.raw.get_cornerVerts(3*t+2)});return e}parameters(){let{params:e}=this.raw;return{radius:e.radius,height:e.height,maxAcceleration:e.maxAcceleration,maxSpeed:e.maxSpeed,collisionQueryRange:e.collisionQueryRange,pathOptimizationRange:e.pathOptimizationRange,separationWeight:e.separationWeight,updateFlags:e.updateFlags,obstacleAvoidanceType:e.obstacleAvoidanceType,queryFilterType:e.queryFilterType,userData:e.userData}}updateParameters(e){let t={...this.parameters(),...e};this.setParameters(t)}setParameters(e){let t={...B,...e},n=new x.Module.dtCrowdAgentParams;n.radius=t.radius,n.height=t.height,n.maxAcceleration=t.maxAcceleration,n.maxSpeed=t.maxSpeed,n.collisionQueryRange=t.collisionQueryRange,n.pathOptimizationRange=t.pathOptimizationRange,n.separationWeight=t.separationWeight,n.updateFlags=t.updateFlags,n.obstacleAvoidanceType=t.obstacleAvoidanceType,n.queryFilterType=t.queryFilterType,n.userData=t.userData,this.crowd.raw.updateAgentParameters(this.agentIndex,n)}overOffMeshConnection(){return x.CrowdUtils.overOffMeshConnection(this.crowd.raw,this.agentIndex)}},H=class{constructor(e,{maxAgents:t,maxAgentRadius:n}){v(this,`agents`,{}),v(this,`accumulator`,0),this.navMesh=e,this.raw=x.Detour.allocCrowd(),this.raw.init(t,n,e.raw.getNavMesh()),this.navMeshQuery=new z(new x.Module.NavMeshQuery(this.raw.getNavMeshQuery()))}update(e,t,n=10){if(t===void 0)this.raw.update(e,void 0);else{this.accumulator+=t;let r=0;for(;this.accumulator>=e&&r<n;)this.raw.update(e,void 0),this.accumulator-=e,r++;let i=this.accumulator%e/e,a=this.getAgents();for(let e of a)A.lerp(e.interpolatedPosition,e.position(),i,e.interpolatedPosition)}}addAgent(e,t){let n={...B,...t},r=new x.Module.dtCrowdAgentParams;r.radius=n.radius,r.height=n.height,r.maxAcceleration=n.maxAcceleration,r.maxSpeed=n.maxSpeed,r.collisionQueryRange=n.collisionQueryRange,r.pathOptimizationRange=n.pathOptimizationRange,r.separationWeight=n.separationWeight,r.updateFlags=n.updateFlags,r.obstacleAvoidanceType=n.obstacleAvoidanceType,r.queryFilterType=n.queryFilterType,r.userData=n.userData;let i=this.raw.addAgent(A.toArray(e),r),a=new V(this,i);return this.agents[i]=a,a}getAgent(e){return this.agents[e]||null}removeAgent(e){let t=typeof e==`number`?e:e.agentIndex;this.raw.removeAgent(t),delete this.agents[t]}getAgentCount(){return this.raw.getAgentCount()}getActiveAgentCount(){return x.CrowdUtils.getActiveAgentCount(this.raw)}getAgents(){return Object.values(this.agents)}getFilter(e){return new R(this.raw.getEditableFilter(e))}destroy(){x.Detour.freeCrowd(this.raw)}},U=class{constructor(e){this.raw=e}tiles(e){return new L(this.raw.get_tiles(e))}tileCount(){return this.raw.tileCount}},W=class{constructor(e){this.raw=e}data(){return j((e=>this.raw.get_data(e)),this.raw.dataSize)}dataSize(){return this.raw.dataSize}},G=class{constructor(e){this.raw=e}tileX(){return this.raw.tileX}tileY(){return this.raw.tileY}},K=class{constructor(e){this.raw=e}data(){return j((e=>this.raw.get_data(e)),this.raw.dataSize)}dataSize(){return this.raw.dataSize}},q=class{constructor(e){this.raw=e??new x.Module.NavMesh}initSolo(e){return this.raw.initSolo(e.raw)}initTiled(e){return this.raw.initTiled(e.raw)}addTile(e,t,n){let r=new x.UnsignedIntRef,i=this.raw.addTile(e.raw,t,n,r),a=r.value;return x.destroy(r),{status:i,tileRef:a}}decodePolyId(e){let t=new x.UnsignedIntRef,n=new x.UnsignedIntRef,r=new x.UnsignedIntRef;this.raw.decodePolyId(e,t,n,r);let i=t.value;x.destroy(t);let a=n.value;x.destroy(n);let o=r.value;return x.destroy(r),{tileSalt:i,tileIndex:a,tilePolygonIndex:o}}encodePolyId(e,t,n){return this.raw.encodePolyId(e,t,n)}removeTile(e){return new W(this.raw.removeTile(e))}calcTileLoc(e){return new G(this.raw.calcTileLoc(A.toArray(e)))}getTileAt(e,t,n){let r=this.raw.getTileAt(e,t,n);return x.isNull(r)?null:new L(r)}getTilesAt(e,t,n){return new U(this.raw.getTilesAt(e,t,n))}getTileRefAt(e,t,n){return this.raw.getTileRefAt(e,t,n)}getTileRef(e){return this.raw.getTileRef(e.raw)}getTileByRef(e){let t=this.raw.getTileByRef(e);return x.isNull(t)?null:new L(t)}getMaxTiles(){return this.raw.getMaxTiles()}getTile(e){return new L(this.raw.getTile(e))}getTileAndPolyByRef(e){let t=this.raw.getTileAndPolyByRef(e),n=new L(t.tile),r=new I(t.poly);return{success:M(t.status),status:t.status,tile:n,poly:r}}getTileAndPolyByRefUnsafe(e){let t=this.raw.getTileAndPolyByRef(e);return{tile:new L(t.tile),poly:new I(t.poly)}}isValidPolyRef(e){return this.raw.isValidPolyRef(e)}getPolyRefBase(e){return this.raw.getPolyRefBase(e.raw)}getOffMeshConnectionPolyEndPoints(e,t){let n=new x.Vec3,r=new x.Vec3,i=this.raw.getOffMeshConnectionPolyEndPoints(e,t,n,r),a=A.fromRaw(n);x.destroy(n);let o=A.fromRaw(r);return x.destroy(r),{success:M(i),status:i,start:a,end:o}}getOffMeshConnectionByRef(e){return new F(this.raw.getOffMeshConnectionByRef(e))}setPolyFlags(e,t){return this.raw.setPolyFlags(e,t)}getPolyFlags(e){let t=new x.UnsignedShortRef,n=this.raw.getPolyFlags(e,t),r=t.value;return x.destroy(t),{status:n,flags:r}}setPolyArea(e,t){return this.raw.setPolyArea(e,t)}getPolyArea(e){let t=new x.UnsignedCharRef,n=this.raw.getPolyArea(e,t),r=t.value;return x.destroy(t),{status:n,area:r}}getTileStateSize(e){return this.raw.getTileStateSize(e.raw)}storeTileState(e,t){return new K(this.raw.storeTileState(e.raw,t))}restoreTileState(e,t,n){return this.raw.restoreTileState(e.raw,t,n)}getDebugNavMesh(){let e=[],t=[],n=0,r=this.getMaxTiles();for(let i=0;i<r;i++){let r=this.getTile(i),a=r.header();if(!a)continue;let o=a.polyCount();for(let i=0;i<o;++i){let a=r.polys(i);if(a.getType()===1)continue;let o=a.vertCount(),s=r.detailMeshes(i),c=s.triBase(),l=s.triCount();for(let i=0;i<l;++i){let l=4*(c+i);for(let i=0;i<3;++i){if(r.detailTris(l+i)<o){let t=3*a.verts(r.detailTris(l+i));e.push(r.verts(t),r.verts(t+1),r.verts(t+2))}else{let t=3*(s.vertBase()+r.detailTris(l+i)-a.vertCount());e.push(r.detailVerts(t),r.detailVerts(t+1),r.detailVerts(t+2))}t.push(n++)}}}}return[e,t]}destroy(){this.raw.destroy(),x.Module.destroy(this.raw)}},J={borderSize:0,tileSize:0,cs:.2,ch:.2,walkableSlopeAngle:60,walkableHeight:2,walkableClimb:2,walkableRadius:.5,maxEdgeLen:12,maxSimplificationError:1.3,minRegionArea:8,mergeRegionArea:20,maxVertsPerPoly:6,detailSampleDist:6,detailSampleMaxError:1},oe=e=>{let t={...J,...e},n=new x.Module.rcConfig;return n.borderSize=t.borderSize,n.tileSize=t.tileSize,n.cs=t.cs,n.ch=t.ch,n.walkableSlopeAngle=t.walkableSlopeAngle,n.walkableHeight=t.walkableHeight,n.walkableClimb=t.walkableClimb,n.walkableRadius=t.walkableRadius,n.maxEdgeLen=t.maxEdgeLen,n.maxSimplificationError=t.maxSimplificationError,n.minRegionArea=t.minRegionArea,n.mergeRegionArea=t.mergeRegionArea,n.maxVertsPerPoly=t.maxVertsPerPoly,n.detailSampleDist=t.detailSampleDist,n.detailSampleMaxError=t.detailSampleMaxError,n},se=class{constructor(e=!0){v(this,`logs`,[]),v(this,`startTimes`,{}),v(this,`accumulatedTimes`,{});let t=new x.Module.RecastBuildContextImpl;t.log=(e,t,n)=>{if(!this.raw.logEnabled())return;let r=t,i=new Uint8Array(x.Module.HEAPU8.buffer,r,n),a=new Uint8Array(n);a.set(i);let o=new TextDecoder().decode(a);this.log(e,o)},t.resetLog=()=>{this.resetLog()},t.startTimer=e=>{this.raw.timerEnabled()&&this.startTimer(e)},t.stopTimer=e=>{this.raw.timerEnabled()&&this.stopTimer(e)},t.getAccumulatedTime=e=>this.raw.timerEnabled()?this.getAccumulatedTime(e):-1,t.resetTimers=()=>{this.raw.timerEnabled()&&(this.startTimes={},this.accumulatedTimes={})},this.raw=new x.Module.RecastBuildContext(t),this.raw.enableTimer(e),this.raw.enableLog(e),this.resetTimers()}log(e,t){this.logs.push({category:e,msg:t})}resetLog(){this.logs=[]}startTimer(e){this.startTimes[e]=performance.now()}stopTimer(e){let t=performance.now()-this.startTimes[e];this.accumulatedTimes[e]===-1?this.accumulatedTimes[e]=t:this.accumulatedTimes[e]+=t}getAccumulatedTime(e){return this.accumulatedTimes[e]}resetTimers(){for(let e=0;e<S.RC_MAX_TIMERS;e++)this.startTimes[e]=-1,this.accumulatedTimes[e]=-1}},Y=class e{constructor(e){this.raw=e}smin(){return this.raw.smin}smax(){return this.raw.smax}area(){return this.raw.area}next(){return x.isNull(this.raw.next)?null:new e(this.raw.next)}},ce=class e{constructor(e){this.raw=e}next(){return x.isNull(this.raw.next)?null:new e(this.raw.next)}items(e){return new Y(this.raw.get_items(e))}},le=class{constructor(e){this.raw=e}width(){return this.raw.width}height(){return this.raw.height}bmin(){return A.fromArray(j((e=>this.raw.get_bmin(e)),3))}bmax(){return A.fromArray(j((e=>this.raw.get_bmax(e)),3))}cs(){return this.raw.cs}ch(){return this.raw.ch}spans(e){return new Y(this.raw.get_spans(e))}pools(e){return new ce(this.raw.get_pools(e))}freelist(e){return new Y(this.raw.get_freelist(e))}},ue=class{constructor(e){this.raw=e}index(){return this.raw.get_index()}count(){return this.raw.get_count()}},de=class{constructor(e){this.raw=e}y(){return this.raw.get_y()}reg(){return this.raw.get_reg()}con(){return this.raw.get_con()}h(){return this.raw.get_h()}},fe=class{constructor(e){this.raw=e}width(){return this.raw.width}height(){return this.raw.height}spanCount(){return this.raw.spanCount}walkableHeight(){return this.raw.walkableHeight}walkableClimb(){return this.raw.walkableClimb}borderSize(){return this.raw.borderSize}maxDistance(){return this.raw.maxDistance}maxRegions(){return this.raw.maxRegions}bmin(){return A.fromArray(j((e=>this.raw.get_bmin(e)),3))}bmax(){return A.fromArray(j((e=>this.raw.get_bmax(e)),3))}cs(){return this.raw.cs}ch(){return this.raw.ch}cells(e){return new ue(this.raw.get_cells(e))}spans(e){return new de(this.raw.get_spans(e))}dist(e){return this.raw.get_dist(e)}areas(e){return this.raw.get_areas(e)}},pe=class{constructor(e){this.raw=e}verts(e){return this.raw.get_verts(e)}nverts(){return this.raw.nverts}rverts(e){return this.raw.get_rverts(e)}nrverts(){return this.raw.nrverts}reg(){return this.raw.reg}area(){return this.raw.area}},me=class{constructor(e){this.raw=e}conts(e){return new pe(this.raw.get_conts(e))}nconts(){return this.raw.nconts}bmin(){return A.fromArray(j((e=>this.raw.get_bmin(e)),3))}bmax(){return A.fromArray(j((e=>this.raw.get_bmax(e)),3))}cs(){return this.raw.cs}ch(){return this.raw.ch}width(){return this.raw.width}height(){return this.raw.height}borderSize(){return this.raw.borderSize}maxError(){return this.raw.maxError}},he=class{constructor(e){this.raw=e}verts(e){return this.raw.get_verts(e)}polys(e){return this.raw.get_polys(e)}regs(e){return this.raw.get_regs(e)}flags(e){return this.raw.get_flags(e)}setFlags(e,t){this.raw.set_flags(e,t)}areas(e){return this.raw.get_areas(e)}setAreas(e,t){return this.raw.set_areas(e,t)}nverts(){return this.raw.nverts}npolys(){return this.raw.npolys}maxpolys(){return this.raw.maxpolys}nvp(){return this.raw.nvp}bmin(){return A.fromArray(j((e=>this.raw.get_bmin(e)),3))}bmax(){return A.fromArray(j((e=>this.raw.get_bmax(e)),3))}cs(){return this.raw.cs}ch(){return this.raw.ch}borderSize(){return this.raw.borderSize}maxEdgeError(){return this.raw.maxEdgeError}},ge=class{constructor(e){this.raw=e}meshes(e){return this.raw.get_meshes(e)}verts(e){return this.raw.get_verts(e)}tris(e){return this.raw.get_tris(e)}nmeshes(){return this.raw.nmeshes}nverts(){return this.raw.nverts}ntris(){return this.raw.ntris}},_e=(e,t,n)=>x.Recast.calcGridSize(e,t,n),ve=(e,t,n,r,i,a,o,s)=>x.Recast.createHeightfield(e.raw,t.raw,n,r,i,a,o,s),ye=(e,t,n,r,i,a,o)=>x.Recast.markWalkableTriangles(e.raw,t,n.raw,r,i.raw,a,o.raw),be=(e,t,n,r,i,a,o,s=1)=>x.Recast.rasterizeTriangles(e.raw,t.raw,n,r.raw,i.raw,a,o.raw,s),xe=(e,t,n)=>x.Recast.filterLowHangingWalkableObstacles(e.raw,t,n.raw),Se=(e,t,n,r)=>x.Recast.filterLedgeSpans(e.raw,t,n,r.raw),Ce=(e,t,n)=>x.Recast.filterWalkableLowHeightSpans(e.raw,t,n.raw),we=(e,t,n,r,i)=>x.Recast.buildCompactHeightfield(e.raw,t,n,r.raw,i.raw),Te=(e,t,n)=>x.Recast.erodeWalkableArea(e.raw,t,n.raw),Ee=(e,t)=>x.Recast.buildDistanceField(e.raw,t.raw),De=(e,t,n,r,i)=>x.Recast.buildRegions(e.raw,t.raw,n,r,i),Oe=(e,t,n,r,i,a=S.RC_CONTOUR_TESS_WALL_EDGES)=>x.Recast.buildContours(e.raw,t.raw,n,r,i.raw,a),ke=(e,t,n,r)=>x.Recast.buildPolyMesh(e.raw,t.raw,n,r.raw),Ae=(e,t,n,r,i,a)=>x.Recast.buildPolyMeshDetail(e.raw,t.raw,n.raw,r,i,a.raw),je=()=>new le(x.Recast.allocHeightfield()),X=e=>x.Recast.freeHeightfield(e.raw),Me=()=>new fe(x.Recast.allocCompactHeightfield()),Z=e=>x.Recast.freeCompactHeightfield(e.raw),Ne=()=>new me(x.Recast.allocContourSet()),Q=e=>x.Recast.freeContourSet(e.raw),Pe=()=>new he(x.Recast.allocPolyMesh()),Fe=e=>x.Recast.freePolyMesh(e.raw),Ie=()=>new ge(x.Recast.allocPolyMeshDetail()),Le=e=>x.Recast.freePolyMeshDetail(e.raw);globalThis.__flowersImportRetryV=4;var $=(e,t)=>{let n={x:1/0,y:1/0,z:1/0},r={x:-1/0,y:-1/0,z:-1/0};for(let i=0;i<t.length;i++){let a=t[i],o=e[3*a],s=e[3*a+1],c=e[3*a+2];n.x=Math.min(n.x,o),n.y=Math.min(n.y,s),n.z=Math.min(n.z,c),r.x=Math.max(r.x,o),r.y=Math.max(r.y,s),r.z=Math.max(r.z,c)}return{bbMin:A.toArray(n),bbMax:A.toArray(r)}},Re={...J},ze=(e,t,n={},r=!1)=>{if(!x.Module)throw Error(`"init" must be called before using any recast-navigation-js APIs. See: https://github.com/isaac-mason/recast-navigation-js?tab=readme-ov-file#initialization`);let i=new se,a={type:`solo`,buildContext:i},o=new q,s=e=>(r||(a.heightfield&&(X(a.heightfield),a.heightfield=void 0),a.compactHeightfield&&(Z(a.compactHeightfield),a.compactHeightfield=void 0),a.contourSet&&(Q(a.contourSet),a.contourSet=void 0),a.polyMesh&&(Fe(a.polyMesh),a.polyMesh=void 0),a.polyMeshDetail&&(Le(a.polyMeshDetail),a.polyMeshDetail=void 0)),o.destroy(),{navMesh:void 0,success:!1,intermediates:a,error:e}),c=e,l=t.length,u=new k;u.copy(c);let d=t,f=t.length/3,p=new ee;p.copy(d);let{bbMin:m,bbMax:h}=$(e,t),g=oe({...Re,...n});g.minRegionArea*=g.minRegionArea,g.mergeRegionArea*=g.mergeRegionArea,g.detailSampleDist=g.detailSampleDist<.9?0:g.cs*g.detailSampleDist,g.detailSampleMaxError=g.ch*g.detailSampleMaxError;let _=_e(m,h,g.cs);g.width=_.width,g.height=_.height;let v=je();if(a.heightfield=v,!ve(i,v,g.width,g.height,m,h,g.cs,g.ch))return s(`Could not create heightfield`);let y=new te;if(y.resize(f),ye(i,g.walkableSlopeAngle,u,l,p,f,y),!be(i,u,l,p,y,f,v,g.walkableClimb))return s(`Could not rasterize triangles`);y.destroy(),u.destroy(),p.destroy(),xe(i,g.walkableClimb,v),Se(i,g.walkableHeight,g.walkableClimb,v),Ce(i,g.walkableHeight,v);let b=Me();if(a.compactHeightfield=b,!we(i,g.walkableHeight,g.walkableClimb,v,b))return s(`Failed to build compact data`);if(r||(X(v),a.heightfield=void 0),!Te(i,g.walkableRadius,b))return s(`Failed to erode walkable area`);if(!Ee(i,b))return s(`Failed to build distance field`);if(!De(i,b,g.borderSize,g.minRegionArea,g.mergeRegionArea))return s(`Failed to build regions`);let C=Ne();if(a.contourSet=C,!Oe(i,b,g.maxSimplificationError,g.maxEdgeLen,C,S.RC_CONTOUR_TESS_WALL_EDGES))return s(`Failed to create contours`);let w=Pe();if(a.polyMesh=w,!ke(i,C,g.maxVertsPerPoly,w))return s(`Failed to triangulate contours`);let T=Ie();if(a.polyMeshDetail=T,!Ae(i,w,b,g.detailSampleDist,g.detailSampleMaxError,T))return s(`Failed to build detail mesh`);r||(Z(b),a.compactHeightfield=void 0,Q(C),a.contourSet=void 0);for(let e=0;e<w.npolys();e++)w.areas(e)==S.RC_WALKABLE_AREA&&w.setAreas(e,0),w.areas(e)==0&&w.setFlags(e,1);let E=new ae;E.setPolyMeshCreateParams(w),E.setPolyMeshDetailCreateParams(T),E.setWalkableHeight(g.walkableHeight),E.setWalkableRadius(g.walkableRadius),E.setWalkableClimb(g.walkableClimb),E.setCellSize(g.cs),E.setCellHeight(g.ch),E.setBuildBvTree(!0),n.offMeshConnections&&E.setOffMeshConnections(n.offMeshConnections);let D=ie(E);if(!D.success)return s(`Failed to create Detour navmesh data`);let{navMeshData:O}=D;return o.initSolo(O)?{success:!0,navMesh:o,intermediates:a}:s(`Failed to create Detour navmesh`)};({...J}),{...J};var Be=e=>{let t=[],n=[],r={},i=0;for(let{positions:a,indices:o}of e)for(let e=0;e<o.length;e++){let s=3*o[e],c=a[s],l=a[s+1],u=a[s+2],d=`${c}_${l}_${u}`,f=r[d];f||(r[d]=f=i,t.push(c,l,u),i++),n.push(f)}return[Float32Array.from(t),Uint32Array.from(n)]};new l,new n,h.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new r(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},m.line={uniforms:s.merge([h.common,h.fog,h.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`},new a,new n,new n,new a,new a,new a,new n,new _,new f,new n,new l,new u,new a,new o;var Ve=class extends i{constructor(e,t){super(),this.navMesh=e,this.navMeshGeometry=new d,this.navMeshMaterial=t!=null&&t.navMeshMaterial?t.navMeshMaterial:new g({color:`orange`,transparent:!0,opacity:.7,depthWrite:!1}),this.update(),this.mesh=new c(this.navMeshGeometry,this.navMeshMaterial),this.add(this.mesh)}update(){let[e,t]=this.navMesh.getDebugNavMesh();this.navMeshGeometry.setAttribute(`position`,new p(Float32Array.from(e),3)),this.navMeshGeometry.setIndex(new p(Uint32Array.from(t),1)),this.navMeshGeometry.computeVertexNormals()}},He=new n,Ue=e=>{let t=[];for(let r of e){var n;let e=r.geometry.attributes.position;if(!e||e.itemSize!==3)continue;r.updateMatrixWorld();let i=new Float32Array(e.array);for(let e=0;e<i.length;e+=3){let t=He.set(i[e],i[e+1],i[e+2]);r.localToWorld(t),i[e]=t.x,i[e+1]=t.y,i[e+2]=t.z}let a=(n=r.geometry.getIndex())==null?void 0:n.array;if(a===void 0){let t=[];for(let n=0;n<e.count;n++)t.push(n);a=t}t.push({positions:i,indices:a})}return Be(t)},We=(e,t={},n=!1)=>{let[r,i]=Ue(e);return ze(r,i,t,n)};export{C as a,z as i,Ve as n,H as r,We as t};
function __flowersImportRetry(u,d){return import(u).catch(function(e){if((typeof window!=="undefined"&&window.__flowersLeaving)||/[?&]retry=1(?:&|$)/.test(u)||!/Importing a module script failed|dynamically imported module|Failed to fetch|error loading dynamically imported module/i.test(String(e&&e.message||e)))throw e;var x=new URL(u,import.meta.url);var h=[x.href];if(d&&d.length){for(var i=0;i<d.length;i++){try{h.push(new URL(d[i],import.meta.url).href);}catch(_){}}}var p=typeof fetch==="function"?Promise.all(h.map(function(a){return fetch(a,{cache:"reload",mode:"cors",credentials:"omit"}).catch(function(){});})):Promise.resolve();return p.then(function(){x.searchParams.set("retry","1");return import(x.href).catch(function(e2){if(typeof window!=="undefined"&&!window.__flowersLeaving&&!window.__flowersAssetRetryPending&&d&&d.length&&/Importing a module script failed|dynamically imported module|Failed to fetch|error loading dynamically imported module/i.test(String(e2&&e2.message||e2))){try{var l=new URL(window.location.href);if(l.searchParams.get("_giftAssetRetry")!=="1"){window.__flowersAssetRetryPending=true;l.searchParams.set("_giftAssetRetry","1");window.location.replace(l.toString());return new Promise(function(){});}}catch(_){}}throw e2;});});});}
