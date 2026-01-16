'use client';

import { GOOGLE_MAPS_API_KEY } from '@/lib/config';
import { useEffect, useRef } from 'react';

interface GoogleMapProps {
    focus?: string;
}



const focusLocations: Record<string, { lat: number; lng: number; zoom: number }> = {
    united_arab_emirates: { lat: 25.0754, lng: 55.152, zoom: 5 },
    saudi_arabia: { lat: 24.7136, lng: 46.6753, zoom: 5 },
    india: { lat: 12.9324, lng: 77.6140, zoom: 5 },
    united_states: { lat: 39.8283, lng: -98.5795, zoom: 5 },
};

const GoogleMap = ({ focus }: GoogleMapProps) => {
    const mapRef = useRef<HTMLDivElement>(null);
    const mapInstance = useRef<google.maps.Map | null>(null);

    useEffect(() => {
        const existingScript = document.getElementById('google-maps-script') as HTMLScriptElement;

        if (!existingScript) {
            const script = document.createElement('script');
            script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&callback=initMap`;
            script.id = 'google-maps-script';
            script.async = true;
            script.defer = true;
            document.body.appendChild(script);

            (window as any).initMap = initMap;
        } else {
            initMap();
        }

        function initMap() {
            if (!mapRef.current || !window.google) return;

            const map = new google.maps.Map(mapRef.current, {
                zoom: 10,
                center: { lat: 12.9324, lng: 77.6140 },
                styles: [
                    { featureType: 'all', elementType: 'labels', stylers: [{ visibility: 'off' }] },
                    { elementType: 'geometry', stylers: [{ color: '#151A26' }] },
                    { elementType: 'labels.text.fill', stylers: [{ color: '#FFFFFF' }] },
                    { elementType: 'labels.text.stroke', stylers: [{ color: '#fff' }] },
                    { featureType: 'administrative', elementType: 'geometry', stylers: [{ color: '#1D1D2F' }] },
                    { featureType: 'administrative.country', elementType: 'labels.text.fill', stylers: [{ color: '#FFFFFF' }] },
                    { featureType: 'administrative.country', elementType: 'geometry', stylers: [{ visibility: 'on' }, { color: '#00A2E9' }] },
                    { featureType: 'poi', elementType: 'geometry', stylers: [{ color: '#1A1A2B' }] },
                    { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#1E1E2C' }] },
                    { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#808080' }] },
                    { featureType: 'road', elementType: 'labels.text.fill', stylers: [{ color: '#808080' }] },
                    { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#808080' }] },
                    { featureType: 'transit', elementType: 'geometry', stylers: [{ color: '#1D1D2A' }] },
                    { featureType: 'water', elementType: 'geometry.fill', stylers: [{ color: '#00A2E9' }] },
                    { featureType: 'water', elementType: 'labels.text.fill', stylers: [{ color: '#fff' }] },
                ],
            });

            mapInstance.current = map;

            const markerImage = {
                url: '/images/contact/google-mark.png',
                scaledSize: new google.maps.Size(100, 100),
            };

            const locations = [
                {
                    position: { lat: 25.0754, lng: 55.152 },
                    content: `
                        <div style="
                            background: #fff;
                            color: #FFFFFF;

                            border-radius: 8px;
                            font-family: 'Segoe UI', sans-serif;
                            font-size: 14px;
                            box-shadow: 0 4px 20px rgba(0, 162, 233, 0.4);
                            max-width: 100%;
                        ">
                            <h4 style="margin: 0 0 8px; color: #00A2E9; font-size: 16px; font-weight: bold!important;">Wisoft Solutions LLC</h4>
                            <p style="margin: 0; line-height: 1.5; color: #000">
                            P.O. Box: 237159, Office M-38,<br/>
                            Curve Building, Sheikh Zayed Road,<br/>
                            Dubai
                            </p>
                        </div>
                             `
                },
                {
                    position: { lat: 24.7136, lng: 46.6753 },
                    content: `
                          <div style="
                            background: #fff;
                            color: #FFFFFF;

                            border-radius: 8px;
                            font-family: 'Segoe UI', sans-serif;
                            font-size: 14px;
                            box-shadow: 0 4px 20px rgba(0, 162, 233, 0.4);
                            max-width: 100%;
                        ">
                            <h4 style="margin: 0 0 8px; color: #00A2E9; font-size: 16px;font-weight: bold!important">Wisoft Solutions LLC</h4>
                            <p style="margin: 0; line-height: 1.5; color: #000">
                            Wisoft Solutions KSA LLC<br/>
                            Office-163, Al-Wurud, Riyadh, KSA
                            </p>
                        </div>
                        `,
                },
                {
                    position: { lat: 12.9324, lng: 77.6140 },
                    content: `
                            <div style="color: #000; font-size: 14px;">
                               
                            </div>
                             <div style="
                            background: #fff;
                            color: #FFFFFF;

                            border-radius: 8px;
                            font-family: 'Segoe UI', sans-serif;
                            font-size: 14px;
                            box-shadow: 0 4px 20px rgba(0, 162, 233, 0.4);
                            max-width: 100%;
                        ">
                            <h4 style="margin: 0 0 8px; color: #00A2E9; font-size: 16px;font-weight: bold!important">WISOFT SOLUTIONS</h4>
                            <p style="margin: 0; line-height: 1.5; color: #000">
                            WISOFT SOLUTIONS,<br/>
                                Office - 001, Ground Floor, Workafella 77/A,<br/>
                                Koramangala, Bengaluru, India
                            </p>
                        </div>
                            `,
                },
                {
                    position: { lat: 39.8283, lng: -98.5795 },
                    content: `
                            <div style="color: #000; font-size: 14px;">
                               
                            </div>
                             <div style="
                            background: #fff;
                            color: #FFFFFF;

                            border-radius: 8px;
                            font-family: 'Segoe UI', sans-serif;
                            font-size: 14px;
                            box-shadow: 0 4px 20px rgba(0, 162, 233, 0.4);
                            max-width: 100%;
                        ">
                            <h4 style="margin: 0 0 8px; color: #00A2E9; font-size: 16px;font-weight: bold!important">WISOFT SOLUTIONS</h4>
                            <p style="margin: 0; line-height: 1.5; color: #000">
                            WISOFT SOLUTIONS,<br/>
                               101 S Garland Avenue Ste108 Orlando
                            </p>
                        </div>
                            `,
                },
            ];
            const bounds = new google.maps.LatLngBounds();

            locations.forEach((loc) => {
                const marker = new google.maps.Marker({
                    position: loc.position,
                    map,
                    icon: markerImage,
                });

                const infoWindow = new google.maps.InfoWindow({
                    content: loc.content,
                });

                marker.addListener('mouseover', () => {
                    infoWindow.open(map, marker);
                });
                marker.addListener('mouseout', () => {
                    infoWindow.close();
                });

                setInterval(() => {
                    marker.setAnimation(google.maps.Animation.BOUNCE);

                 
                    setTimeout(() => {
                        marker.setAnimation(null);
                    }, 100); 
                }, 2500); 

                bounds.extend(marker.getPosition() as google.maps.LatLng);


            });



            map.fitBounds(bounds);

            const countryLabels = [
                { name: 'India', position: { lat: 22.0, lng: 78.0 } },
                { name: 'UAE', position: { lat: 25.0754, lng: 55.152 } },
                { name: 'USA', position: { lat: 39.8283, lng: -98.5795 } },
                { name: 'Saudi Arabia', position: { lat: 24.7136, lng: 46.6753 } },
            ];



            countryLabels.forEach((label) => {
                new google.maps.Marker({
                    position: label.position,
                    map: mapInstance.current!,
                    label: {
                        text: label.name,
                        color: '#FFFFFF',
                        fontSize: '14px',
                        fontWeight: 'bold',
                    },
                    icon: {
                        path: google.maps.SymbolPath.CIRCLE,
                        scale: 0,
                    },
                });
            });
        }
    }, []);


    useEffect(() => {
        if (!focus || !mapInstance.current) return;
        const location = focusLocations[focus];
        if (location) {
            mapInstance.current.setZoom(location.zoom);
            mapInstance.current.panTo({ lat: location.lat, lng: location.lng });
        }
    }, [focus]);

    return <div ref={mapRef} id="wisoft_map" style={{ height: '100%', width: '100%' }
    } />;
};

export default GoogleMap;
