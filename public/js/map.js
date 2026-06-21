maptilersdk.config.apiKey = mapToken;

const map = new maptilersdk.Map({
    container: "map",
    style: maptilersdk.MapStyle.STREETS,
    center: listing.geometry.coordinates,
    zoom: 14,
});

const popup = new maptilersdk.Popup({
    offset: 25,
}).setHTML(
    `<h4>${listing.title}</h4>
     <p>Exact location provided after booking</p>`
);

new maptilersdk.Marker({
    color: "red",
})
.setLngLat(
    listing.geometry.coordinates
)
.setPopup(popup)
.addTo(map);