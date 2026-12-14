import * as maplibregl from 'maplibre-gl'
import { setWorkerUrl } from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'
import 'maplibre-gl/dist/maplibre-gl.css'

// Cấu hình Worker cho MapLibre GL theo chuẩn Vite
setWorkerUrl(workerUrl)

export const OPENFREEMAP_STYLE = 'https://tiles.openfreemap.org/styles/liberty'

let boDemId = 0

function chuanHoaLngLat(toaDo) {
    if (!toaDo) return [108.2022, 16.0544]
    if (Array.isArray(toaDo)) {
        const a = Number(toaDo[0])
        const b = Number(toaDo[1])
        if (!Number.isFinite(a) || !Number.isFinite(b)) return [108.2022, 16.0544]
        // Nếu phần tử đầu > 90 (ví dụ 108.xx của Đà Nẵng), đây đã là [lng, lat]
        if (Math.abs(a) > 90 && Math.abs(b) <= 90) {
            return [a, b]
        }
        return [b, a]
    }
    if (typeof toaDo === 'object') {
        const lat = Number(toaDo.lat ?? toaDo.vi_do ?? 16.0544)
        const lng = Number(toaDo.lng ?? toaDo.lon ?? toaDo.kinh_do ?? 108.2022)
        if (!Number.isFinite(lat) || !Number.isFinite(lng)) return [108.2022, 16.0544]
        return [lng, lat]
    }
    return [108.2022, 16.0544]
}

function chuanHoaLatLngObj(toaDo) {
    const [lng, lat] = chuanHoaLngLat(toaDo)
    return { lat, lng }
}

class BanDoMapLibre {
    constructor(container, options = {}) {
        const el = typeof container === 'string' ? document.getElementById(container) : container
        const center = options.center ? chuanHoaLngLat(options.center) : [108.2022, 16.0544]
        const zoom = options.zoom ?? 12
        this._currentStyle = options.style || OPENFREEMAP_STYLE

        this._map = new maplibregl.Map({
            container: el,
            style: this._currentStyle,
            center,
            zoom,
            attributionControl: false,
        })

        if (options.zoomControl !== false) {
            this._map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-left')
        }

        this._layers = new Set()
        this._styleReady = false
        this._pendingCallbacks = []
        this._resizeObserver = null

        if (el && typeof ResizeObserver !== 'undefined') {
            this._resizeObserver = new ResizeObserver(() => {
                if (this._map) {
                    requestAnimationFrame(() => {
                        try { if (this._map) this._map.resize() } catch (e) { /* ignore */ }
                    })
                }
            })
            this._resizeObserver.observe(el)
        }

        this._map.on('load', () => {
            this._styleReady = true
            try { this._map.resize() } catch (e) { /* ignore */ }
            while (this._pendingCallbacks.length > 0) {
                const fn = this._pendingCallbacks.shift()
                try { fn() } catch (e) { console.warn('MapLibre pending task:', e) }
            }
        })
    }

    _whenReady(fn) {
        if (this._styleReady || (this._map && this._map.isStyleLoaded && this._map.isStyleLoaded())) {
            this._styleReady = true
            fn()
        } else {
            this._pendingCallbacks.push(fn)
        }
    }

    setView(center, zoom) {
        if (!this._map) return this
        const opts = { center: chuanHoaLngLat(center) }
        if (typeof zoom === 'number') opts.zoom = zoom
        this._map.jumpTo(opts)
        return this
    }

    flyTo(center, zoom, options = {}) {
        if (!this._map) return this
        const opts = { center: chuanHoaLngLat(center), essential: true, ...options }
        if (typeof zoom === 'number') opts.zoom = zoom
        this._map.flyTo(opts)
        return this
    }

    panTo(center) {
        if (!this._map) return this
        this._map.panTo(chuanHoaLngLat(center))
        return this
    }

    fitBounds(bounds, options = {}) {
        if (!this._map || !bounds) return this
        let mlBounds = null
        if (bounds._bounds) {
            mlBounds = bounds._bounds
        } else if (Array.isArray(bounds) && bounds.length > 0) {
            mlBounds = new maplibregl.LngLatBounds()
            bounds.forEach((p) => {
                if (Array.isArray(p) && p.length >= 2) {
                    mlBounds.extend(chuanHoaLngLat(p))
                }
            })
        }
        if (mlBounds && !mlBounds.isEmpty()) {
            const pad = Array.isArray(options.padding) ? options.padding[0] : (options.padding ?? 40)
            this._map.fitBounds(mlBounds, {
                padding: pad,
                maxZoom: options.maxZoom ?? 16,
                duration: 500,
            })
        }
        return this
    }

    invalidateSize() {
        if (this._map) {
            try { this._map.resize() } catch (e) { /* ignore */ }
        }
        return this
    }

    resize() {
        return this.invalidateSize()
    }

    getZoom() {
        return this._map ? this._map.getZoom() : 12
    }

    getCenter() {
        if (!this._map) return { lat: 16.0544, lng: 108.2022 }
        const c = this._map.getCenter()
        return { lat: c.lat, lng: c.lng }
    }

    on(eventName, handler) {
        if (!this._map) return this
        if (eventName === 'click') {
            this._map.on('click', (e) => {
                handler({
                    latlng: { lat: e.lngLat.lat, lng: e.lngLat.lng },
                    originalEvent: e.originalEvent,
                })
            })
        } else {
            this._map.on(eventName, handler)
        }
        return this
    }

    addControl(ctrl) {
        if (this._map && ctrl && ctrl._ctrl) {
            this._map.addControl(ctrl._ctrl, ctrl._position || 'top-left')
        }
        return this
    }

    addLayer(layer) {
        if (layer && typeof layer.addTo === 'function') {
            layer.addTo(this)
        }
        return this
    }

    removeLayer(layer) {
        if (layer && typeof layer.remove === 'function') {
            layer.remove()
        }
        this._layers.delete(layer)
        return this
    }

    setStyle(styleUrl) {
        if (!this._map || !styleUrl || styleUrl === this._currentStyle) return this
        this._currentStyle = styleUrl
        this._styleReady = false
        this._map.setStyle(styleUrl)
        const markReady = () => {
            if (this._styleReady) return
            this._styleReady = true
            try { if (this._map) this._map.resize() } catch (e) { /* ignore */ }
            while (this._pendingCallbacks.length > 0) {
                const fn = this._pendingCallbacks.shift()
                try { fn() } catch (e) { console.warn('MapLibre pending task:', e) }
            }
        }
        this._map.once('style.load', markReady)
        this._map.once('idle', markReady)
        return this
    }

    remove() {
        if (this._resizeObserver) {
            try { this._resizeObserver.disconnect() } catch (e) { /* ignore */ }
            this._resizeObserver = null
        }
        this._layers.forEach((l) => {
            try { if (l && typeof l.remove === 'function') l.remove() } catch (e) { /* ignore */ }
        })
        this._layers.clear()
        if (this._map) {
            try { this._map.remove() } catch (e) { /* ignore */ }
            this._map = null
        }
    }
}

class MarkerMapLibre {
    constructor(latlng, options = {}) {
        this._latlng = chuanHoaLatLngObj(latlng)
        this._options = options
        this._popup = null
        this._handlers = {}

        const markerOpts = {
            draggable: Boolean(options.draggable),
        }

        if (options.icon && options.icon.__isHtmlIcon) {
            const el = document.createElement('div')
            el.className = options.icon.className || 'maplibre-custom-marker'
            el.innerHTML = options.icon.html || ''
            el.style.cursor = 'pointer'
            markerOpts.element = el
            markerOpts.anchor = 'center'
        } else {
            markerOpts.color = options.color || '#0ea5e9'
        }

        this._marker = new maplibregl.Marker(markerOpts).setLngLat([this._latlng.lng, this._latlng.lat])

        if (options.draggable) {
            this._marker.on('dragend', () => {
                const pos = this._marker.getLngLat()
                this._latlng = { lat: pos.lat, lng: pos.lng }
                this._emit('dragend', { target: this })
            })
        }

        const el = this._marker.getElement()
        if (el) {
            el.addEventListener('click', (e) => {
                e.stopPropagation()
                this._emit('click', { latlng: this._latlng, target: this, originalEvent: e })
            })
        }
    }

    _emit(ev, payload) {
        const list = this._handlers[ev] || []
        list.forEach((fn) => fn(payload))
    }

    addTo(target) {
        if (!target) return this
        if (target instanceof NhomLayerMapLibre) {
            target.addLayer(this)
            return this
        }
        if (target._map) {
            this._targetMap = target
            this._marker.addTo(target._map)
            target._layers.add(this)
        }
        return this
    }

    bindPopup(content, options = {}) {
        const popupOpts = {
            offset: 20,
            maxWidth: options.maxWidth ? `${options.maxWidth}px` : '300px',
            closeButton: options.closeButton !== false,
        }
        this._popup = new maplibregl.Popup(popupOpts).setHTML(String(content || ''))
        this._marker.setPopup(this._popup)
        return this
    }

    openPopup() {
        if (this._popup && this._targetMap && this._targetMap._map) {
            if (!this._popup.isOpen()) {
                this._marker.togglePopup()
            }
        }
        return this
    }

    closePopup() {
        if (this._popup && this._popup.isOpen()) {
            this._marker.togglePopup()
        }
        return this
    }

    on(ev, fn) {
        if (!this._handlers[ev]) this._handlers[ev] = []
        this._handlers[ev].push(fn)
        return this
    }

    getLatLng() {
        const pos = this._marker.getLngLat()
        return { lat: pos.lat, lng: pos.lng }
    }

    setLatLng(latlng) {
        this._latlng = chuanHoaLatLngObj(latlng)
        this._marker.setLngLat([this._latlng.lng, this._latlng.lat])
        return this
    }

    remove() {
        try { this._marker.remove() } catch (e) { /* ignore */ }
    }
}

class CircleMarkerMapLibre extends MarkerMapLibre {
    constructor(latlng, options = {}) {
        const radius = Number(options.radius || 7)
        const size = radius * 2
        const fill = options.fillColor || options.color || '#0ea5e9'
        const stroke = options.color || '#ffffff'
        const weight = options.weight ?? 2
        const opacity = options.fillOpacity ?? 0.9

        const html = `<div style="width:${size}px;height:${size}px;border-radius:50%;background:${fill};border:${weight}px solid ${stroke};opacity:${opacity};box-shadow:0 2px 6px rgba(0,0,0,0.28);"></div>`
        super(latlng, {
            ...options,
            icon: {
                __isHtmlIcon: true,
                className: 'maplibre-circle-marker',
                html,
            },
        })
    }
}

class PolylineMapLibre {
    constructor(latlngs = [], options = {}) {
        this._latlngs = Array.isArray(latlngs)
            ? latlngs.filter((p) => {
                if (Array.isArray(p)) return Number.isFinite(Number(p[0])) && Number.isFinite(Number(p[1])) && (Number(p[0]) !== 0 || Number(p[1]) !== 0)
                if (p && typeof p === 'object') return Number.isFinite(Number(p.lat ?? p.vi_do)) && Number.isFinite(Number(p.lng ?? p.lon ?? p.kinh_do))
                return false
            })
            : []
        this._options = options
        this._id = `ml-line-${++boDemId}`
        this._targetMap = null
        this._removed = false
    }

    addTo(target) {
        if (!target || this._removed) return this
        if (target instanceof NhomLayerMapLibre) {
            target.addLayer(this)
            return this
        }
        if (target._map) {
            this._targetMap = target
            target._layers.add(this)
            const coords = this._latlngs.map((p) => chuanHoaLngLat(p))
            if (coords.length < 2) return this
            target._whenReady(() => {
                if (this._removed || !target._map) return
                if (target._map.getLayer(this._id)) target._map.removeLayer(this._id)
                if (target._map.getSource(this._id)) target._map.removeSource(this._id)

                target._map.addSource(this._id, {
                    type: 'geojson',
                    data: {
                        type: 'Feature',
                        geometry: { type: 'LineString', coordinates: coords },
                    },
                })

                const paint = {
                    'line-color': this._options.color || '#0ea5e9',
                    'line-width': this._options.weight || 4,
                    'line-opacity': this._options.opacity ?? 0.85,
                }
                if (this._options.dashArray) {
                    const parts = String(this._options.dashArray).split(/[\s,]+/).map(Number).filter((n) => n > 0)
                    if (parts.length > 0) paint['line-dasharray'] = parts
                }

                target._map.addLayer({
                    id: this._id,
                    type: 'line',
                    source: this._id,
                    layout: { 'line-join': 'round', 'line-cap': 'round' },
                    paint,
                })
            })
        }
        return this
    }

    getBounds() {
        return new KhungToaDoMapLibre(this._latlngs)
    }

    remove() {
        this._removed = true
        const m = this._targetMap && this._targetMap._map
        if (m) {
            try {
                if (m.getLayer(this._id)) m.removeLayer(this._id)
                if (m.getSource(this._id)) m.removeSource(this._id)
            } catch (e) { /* ignore */ }
        }
    }
}

class NhomLayerMapLibre {
    constructor(layers = []) {
        this._items = [...layers]
        this._targetMap = null
    }

    addTo(map) {
        this._targetMap = map
        if (map && map._layers) map._layers.add(this)
        this._items.forEach((l) => {
            if (l && typeof l.addTo === 'function') l.addTo(map)
        })
        return this
    }

    addLayer(layer) {
        this._items.push(layer)
        if (this._targetMap && layer && typeof layer.addTo === 'function') {
            layer.addTo(this._targetMap)
        }
        return this
    }

    removeLayer(layer) {
        this._items = this._items.filter((x) => x !== layer)
        if (layer && typeof layer.remove === 'function') layer.remove()
        return this
    }

    clearLayers() {
        this._items.forEach((l) => {
            try { if (l && typeof l.remove === 'function') l.remove() } catch (e) { /* ignore */ }
        })
        this._items = []
        return this
    }

    getLayers() {
        return [...this._items]
    }

    eachLayer(fn) {
        if (typeof fn === 'function') {
            this._items.forEach((layer) => fn(layer))
        }
        return this
    }

    getBounds() {
        const b = new KhungToaDoMapLibre()
        this._items.forEach((l) => {
            if (l && typeof l.getLatLng === 'function') {
                const pos = l.getLatLng()
                b.extend([pos.lat, pos.lng])
            }
        })
        return b
    }

    remove() {
        this.clearLayers()
    }
}

class KhungToaDoMapLibre {
    constructor(points = []) {
        this._bounds = new maplibregl.LngLatBounds()
        if (Array.isArray(points)) {
            points.forEach((p) => this.extend(p))
        }
    }

    extend(latlng) {
        const [lng, lat] = chuanHoaLngLat(latlng)
        if (Number.isFinite(lng) && Number.isFinite(lat) && (lng !== 0 || lat !== 0)) {
            this._bounds.extend([lng, lat])
        }
        return this
    }

    pad(bufferRatio = 0.1) {
        if (this._bounds.isEmpty()) return this
        const sw = this._bounds.getSouthWest()
        const ne = this._bounds.getNorthEast()
        const dLat = Math.max(0.002, Math.abs(ne.lat - sw.lat) * Number(bufferRatio || 0.1))
        const dLng = Math.max(0.002, Math.abs(ne.lng - sw.lng) * Number(bufferRatio || 0.1))
        this._bounds.extend([sw.lng - dLng, sw.lat - dLat])
        this._bounds.extend([ne.lng + dLng, ne.lat + dLat])
        return this
    }

    isValid() {
        return !this._bounds.isEmpty()
    }
}

export const banDoLib = {
    map(container, options) {
        return new BanDoMapLibre(container, options)
    },
    marker(latlng, options) {
        return new MarkerMapLibre(latlng, options)
    },
    circleMarker(latlng, options) {
        return new CircleMarkerMapLibre(latlng, options)
    },
    divIcon(options = {}) {
        return { __isHtmlIcon: true, ...options }
    },
    polyline(latlngs, options) {
        return new PolylineMapLibre(latlngs, options)
    },
    layerGroup(layers) {
        return new NhomLayerMapLibre(layers)
    },
    featureGroup(layers) {
        return new NhomLayerMapLibre(layers)
    },
    latLngBounds(points) {
        return new KhungToaDoMapLibre(points)
    },
    control: {
        zoom(options = {}) {
            const posMap = {
                topleft: 'top-left',
                topright: 'top-right',
                bottomleft: 'bottom-left',
                bottomright: 'bottom-right',
            }
            return {
                _ctrl: new maplibregl.NavigationControl({ showCompass: false }),
                _position: posMap[options.position] || 'top-left',
                addTo(map) {
                    if (map && typeof map.addControl === 'function') map.addControl(this)
                    return this
                },
            }
        },
    },
    tileLayer() {
        return {
            addTo() { return this },
            remove() {},
        }
    },
}

export function createOpenFreeMapLayer(style = OPENFREEMAP_STYLE) {
    return {
        _style: style,
        addTo(map) {
            if (map && typeof map.setStyle === 'function' && style && style !== OPENFREEMAP_STYLE) {
                map.setStyle(style)
            }
            return this
        },
        remove() {},
    }
}

export function decodePolyline6(encoded) {
    if (!encoded) return []
    const points = []
    let index = 0
    let lat = 0
    let lng = 0
    const len = encoded.length

    while (index < len) {
        let b
        let shift = 0
        let result = 0
        do {
            b = encoded.charCodeAt(index++) - 63
            result |= (b & 0x1f) << shift
            shift += 5
        } while (b >= 0x20 && index < len)
        const dlat = (result & 1) ? ~(result >> 1) : (result >> 1)
        lat += dlat

        shift = 0
        result = 0
        do {
            b = encoded.charCodeAt(index++) - 63
            result |= (b & 0x1f) << shift
            shift += 5
        } while (b >= 0x20 && index < len)
        const dlng = (result & 1) ? ~(result >> 1) : (result >> 1)
        lng += dlng

        points.push([Number((lng / 1e6).toFixed(6)), Number((lat / 1e6).toFixed(6))])
    }

    return points
}

async function fetchSingleRoadChunk(locations, costing = 'auto') {
    // 1. Thử Valhalla (giới hạn <= 10 điểm/lần)
    try {
        const res = await fetch('https://valhalla1.openstreetmap.de/route', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                locations,
                costing,
                units: 'kilometers',
            }),
        })
        if (res.ok) {
            const data = await res.json()
            const legs = data?.trip?.legs || []
            const coordinates = []
            for (const leg of legs) {
                if (!leg?.shape) continue
                const decoded = decodePolyline6(leg.shape)
                decoded.forEach((pt, idx) => {
                    if (idx === 0 && coordinates.length > 0) {
                        const last = coordinates[coordinates.length - 1]
                        if (Math.abs(last[0] - pt[0]) < 1e-6 && Math.abs(last[1] - pt[1]) < 1e-6) return
                    }
                    coordinates.push(pt)
                })
            }
            if (coordinates.length >= 2) {
                const summary = data?.trip?.summary || {}
                return {
                    coordinates,
                    distance: Math.round((Number(summary.length || 0) * 1000) * 10) / 10,
                    duration: Math.round(Number(summary.time || 0) * 10) / 10,
                }
            }
        }
    } catch (e) { /* fallback to OSRM */ }

    // 2. Fallback sang OSRM public router
    try {
        const osrmProfile = costing === 'pedestrian' ? 'foot' : (costing === 'bicycle' ? 'bike' : 'driving')
        const osrmCoords = locations.map(l => `${l.lon},${l.lat}`).join(';')
        const osrmRes = await fetch(`https://router.project-osrm.org/route/v1/${osrmProfile}/${osrmCoords}?overview=full&geometries=geojson`)
        if (osrmRes.ok) {
            const osrmData = await osrmRes.json()
            const route = osrmData?.routes?.[0]
            const coords = route?.geometry?.coordinates || []
            if (coords.length >= 2) {
                return {
                    coordinates: coords,
                    distance: Math.round(Number(route.distance || 0) * 10) / 10,
                    duration: Math.round(Number(route.duration || 0) * 10) / 10,
                }
            }
        }
    } catch (e2) { /* ignore */ }

    return null
}

export async function fetchValhallaDirectRoute(coordStr, costing = 'auto') {
    if (!coordStr) return null
    const rawLocations = coordStr.split(';').map(pair => {
        const [lon, lat] = pair.trim().split(',').map(Number)
        return Number.isFinite(lon) && Number.isFinite(lat) ? { lon, lat } : null
    }).filter(Boolean)

    const locations = []
    for (const loc of rawLocations) {
        const prev = locations[locations.length - 1]
        if (!prev || Math.abs(prev.lon - loc.lon) > 1e-5 || Math.abs(prev.lat - loc.lat) > 1e-5) {
            locations.push(loc)
        }
    }

    if (locations.length < 2) return null

    const coordinates = []
    let totalDistance = 0
    let totalDuration = 0
    const appendPts = (pts) => {
        pts.forEach((pt, idx) => {
            if (idx === 0 && coordinates.length > 0) {
                const last = coordinates[coordinates.length - 1]
                if (Math.abs(last[0] - pt[0]) < 1e-6 && Math.abs(last[1] - pt[1]) < 1e-6) return
            }
            coordinates.push(pt)
        })
    }

    const maxChunk = 10
    for (let i = 0; i < locations.length - 1; i += (maxChunk - 1)) {
        const slice = locations.slice(i, i + maxChunk)
        if (slice.length < 2) break

        const chunkRes = await fetchSingleRoadChunk(slice, costing)
        if (chunkRes && chunkRes.coordinates?.length >= 2) {
            appendPts(chunkRes.coordinates)
            totalDistance += chunkRes.distance
            totalDuration += chunkRes.duration
            continue
        }

        // Tách theo cặp để điểm ngoại tuyến (đảo/núi) không phá hỏng các chặng đường bộ khác
        if (slice.length > 2) {
            for (let k = 0; k < slice.length - 1; k++) {
                const pair = [slice[k], slice[k + 1]]
                const pairRes = await fetchSingleRoadChunk(pair, costing)
                if (pairRes && pairRes.coordinates?.length >= 2) {
                    appendPts(pairRes.coordinates)
                    totalDistance += pairRes.distance
                    totalDuration += pairRes.duration
                } else {
                    appendPts([[pair[0].lon, pair[0].lat], [pair[1].lon, pair[1].lat]])
                }
            }
        } else {
            appendPts([[slice[0].lon, slice[0].lat], [slice[1].lon, slice[1].lat]])
        }
    }

    if (coordinates.length < 2) return null
    return {
        coordinates,
        distance: Math.round(totalDistance * 10) / 10,
        duration: Math.round(totalDuration * 10) / 10,
    }
}

export { maplibregl }
export default banDoLib
