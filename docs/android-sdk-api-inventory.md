# Android Native SDK API inventory (13.6.1 OpenGL ES)

Generated from the pinned MapLibre SDK classes.jar with JDK javap -public.
Scope: MapLibre entry point, map/camera/geometry/style/location/offline/annotations/snapshotter/storage/net/http packages. Includes constructors, overloads and publicly declared JVM signatures; some JVM-public classes are SDK implementation details, not a supported application API. Inherited members are listed on their declaring types. Does not make every JVM method a safe cross-platform JavaScript API.

Classes: **297**; declared public signatures: **2694**.

For the supported JSON facade and native UTS escape hatch, see [Android usage](android-usage.md) and [coverage plan](android-sdk-coverage.md).

## org.maplibre.android.MapLibre

~~~java
public static synchronized org.maplibre.android.MapLibre getInstance(android.content.Context);
public static synchronized org.maplibre.android.MapLibre getInstance(android.content.Context, java.lang.String, org.maplibre.android.WellKnownTileServer);
public static synchronized org.maplibre.android.MapLibre getInstance(android.content.Context, java.lang.String, org.maplibre.android.WellKnownTileServer, org.maplibre.android.RenderingEngine$Type);
public static java.lang.String getApiKey();
public static void setApiKey(java.lang.String);
public static org.maplibre.android.util.TileServerOptions getTileServerOptions();
public static org.maplibre.android.util.DefaultStyle[] getPredefinedStyles();
public static org.maplibre.android.util.DefaultStyle getPredefinedStyle(java.lang.String);
public static android.content.Context getApplicationContext();
public static synchronized void setConnected(java.lang.Boolean);
public static synchronized java.lang.Boolean isConnected();
public static org.maplibre.android.ModuleProvider getModuleProvider();
public static void setModuleProvider(org.maplibre.android.ModuleProvider);
public static void throwIfApiKeyInvalid(java.lang.String);
public static boolean hasInstance();
~~~

## org.maplibre.android.annotations.Annotation

~~~java
public long getId();
public void remove();
public void setId(long);
public void setMapLibreMap(org.maplibre.android.maps.MapLibreMap);
public void setMapView(org.maplibre.android.maps.MapView);
public int compareTo(org.maplibre.android.annotations.Annotation);
public boolean equals(java.lang.Object);
public int hashCode();
public int compareTo(java.lang.Object);
~~~

## org.maplibre.android.annotations.BaseMarkerOptions

~~~java
public org.maplibre.android.annotations.BaseMarkerOptions();
public T position(org.maplibre.android.geometry.LatLng);
public T snippet(java.lang.String);
public T title(java.lang.String);
public T icon(org.maplibre.android.annotations.Icon);
public T setIcon(org.maplibre.android.annotations.Icon);
public T setPosition(org.maplibre.android.geometry.LatLng);
public T setSnippet(java.lang.String);
public T setTitle(java.lang.String);
public abstract T getThis();
public abstract U getMarker();
~~~

## org.maplibre.android.annotations.BasePointCollection

~~~java
public java.util.List<org.maplibre.android.geometry.LatLng> getPoints();
public void setPoints(java.util.List<org.maplibre.android.geometry.LatLng>);
public void addPoint(org.maplibre.android.geometry.LatLng);
public float getAlpha();
public void setAlpha(float);
~~~

## org.maplibre.android.annotations.BubbleLayout

~~~java
public org.maplibre.android.annotations.BubbleLayout(android.content.Context);
public org.maplibre.android.annotations.BubbleLayout(android.content.Context, android.util.AttributeSet);
public org.maplibre.android.annotations.BubbleLayout(android.content.Context, android.util.AttributeSet, int);
public org.maplibre.android.annotations.ArrowDirection getArrowDirection();
public org.maplibre.android.annotations.BubbleLayout setArrowDirection(org.maplibre.android.annotations.ArrowDirection);
public float getArrowWidth();
public org.maplibre.android.annotations.BubbleLayout setArrowWidth(float);
public float getArrowHeight();
public org.maplibre.android.annotations.BubbleLayout setArrowHeight(float);
public float getArrowPosition();
public org.maplibre.android.annotations.BubbleLayout setArrowPosition(float);
public float getCornersRadius();
public org.maplibre.android.annotations.BubbleLayout setCornersRadius(float);
public int getBubbleColor();
public org.maplibre.android.annotations.BubbleLayout setBubbleColor(int);
public float getStrokeWidth();
public org.maplibre.android.annotations.BubbleLayout setStrokeWidth(float);
public int getStrokeColor();
public org.maplibre.android.annotations.BubbleLayout setStrokeColor(int);
~~~

## org.maplibre.android.annotations.Icon

~~~java
public java.lang.String getId();
public android.graphics.Bitmap getBitmap();
public float getScale();
public byte[] toBytes();
public boolean equals(java.lang.Object);
public int hashCode();
~~~

## org.maplibre.android.annotations.IconFactory

~~~java
public static synchronized org.maplibre.android.annotations.IconFactory getInstance(android.content.Context);
public org.maplibre.android.annotations.Icon fromBitmap(android.graphics.Bitmap);
public org.maplibre.android.annotations.Icon fromResource(int);
public org.maplibre.android.annotations.Icon defaultMarker();
public org.maplibre.android.annotations.Icon fromAsset(java.lang.String);
public org.maplibre.android.annotations.Icon fromPath(java.lang.String);
public org.maplibre.android.annotations.Icon fromFile(java.lang.String);
public static org.maplibre.android.annotations.Icon recreate(java.lang.String, android.graphics.Bitmap);
~~~

## org.maplibre.android.annotations.InfoWindow

~~~java
public void update();
public android.view.View getView();
~~~

## org.maplibre.android.annotations.Marker

~~~java
public org.maplibre.android.annotations.Marker(org.maplibre.android.annotations.BaseMarkerOptions);
public org.maplibre.android.geometry.LatLng getPosition();
public java.lang.String getSnippet();
public java.lang.String getTitle();
public void hideInfoWindow();
public boolean isInfoWindowShown();
public void setPosition(org.maplibre.android.geometry.LatLng);
public void setSnippet(java.lang.String);
public void setIcon(org.maplibre.android.annotations.Icon);
public org.maplibre.android.annotations.Icon getIcon();
public void setTitle(java.lang.String);
public org.maplibre.android.annotations.InfoWindow getInfoWindow();
public org.maplibre.android.annotations.InfoWindow showInfoWindow(org.maplibre.android.maps.MapLibreMap, org.maplibre.android.maps.MapView);
public void setTopOffsetPixels(int);
public void setRightOffsetPixels(int);
public java.lang.String toString();
~~~

## org.maplibre.android.annotations.MarkerOptions

~~~java
public org.maplibre.android.annotations.MarkerOptions();
public org.maplibre.android.annotations.MarkerOptions getThis();
public int describeContents();
public void writeToParcel(android.os.Parcel, int);
public org.maplibre.android.annotations.Marker getMarker();
public org.maplibre.android.geometry.LatLng getPosition();
public java.lang.String getSnippet();
public java.lang.String getTitle();
public org.maplibre.android.annotations.Icon getIcon();
public boolean equals(java.lang.Object);
public int hashCode();
public org.maplibre.android.annotations.BaseMarkerOptions getThis();
~~~

## org.maplibre.android.annotations.Polygon

~~~java
public int getFillColor();
public int getStrokeColor();
public java.util.List<java.util.List<org.maplibre.android.geometry.LatLng>> getHoles();
public void setFillColor(int);
public void setStrokeColor(int);
public void setHoles(java.util.List<? extends java.util.List<org.maplibre.android.geometry.LatLng>>);
~~~

## org.maplibre.android.annotations.PolygonOptions

~~~java
public int describeContents();
public void writeToParcel(android.os.Parcel, int);
public org.maplibre.android.annotations.PolygonOptions();
public org.maplibre.android.annotations.PolygonOptions add(org.maplibre.android.geometry.LatLng);
public org.maplibre.android.annotations.PolygonOptions add(org.maplibre.android.geometry.LatLng...);
public org.maplibre.android.annotations.PolygonOptions addAll(java.lang.Iterable<org.maplibre.android.geometry.LatLng>);
public org.maplibre.android.annotations.PolygonOptions addHole(java.util.List<org.maplibre.android.geometry.LatLng>);
public org.maplibre.android.annotations.PolygonOptions addHole(java.util.List<org.maplibre.android.geometry.LatLng>...);
public org.maplibre.android.annotations.PolygonOptions addAllHoles(java.lang.Iterable<java.util.List<org.maplibre.android.geometry.LatLng>>);
public org.maplibre.android.annotations.PolygonOptions alpha(float);
public float getAlpha();
public org.maplibre.android.annotations.PolygonOptions fillColor(int);
public int getFillColor();
public org.maplibre.android.annotations.Polygon getPolygon();
public org.maplibre.android.annotations.PolygonOptions strokeColor(int);
public int getStrokeColor();
public java.util.List<org.maplibre.android.geometry.LatLng> getPoints();
public java.util.List<java.util.List<org.maplibre.android.geometry.LatLng>> getHoles();
public boolean equals(java.lang.Object);
public int hashCode();
~~~

## org.maplibre.android.annotations.Polyline

~~~java
public int getColor();
public float getWidth();
public void setColor(int);
public void setWidth(float);
~~~

## org.maplibre.android.annotations.PolylineOptions

~~~java
public int describeContents();
public void writeToParcel(android.os.Parcel, int);
public org.maplibre.android.annotations.PolylineOptions();
public org.maplibre.android.annotations.PolylineOptions add(org.maplibre.android.geometry.LatLng);
public org.maplibre.android.annotations.PolylineOptions add(org.maplibre.android.geometry.LatLng...);
public org.maplibre.android.annotations.PolylineOptions addAll(java.lang.Iterable<org.maplibre.android.geometry.LatLng>);
public org.maplibre.android.annotations.PolylineOptions alpha(float);
public float getAlpha();
public org.maplibre.android.annotations.PolylineOptions color(int);
public int getColor();
public org.maplibre.android.annotations.Polyline getPolyline();
public float getWidth();
public org.maplibre.android.annotations.PolylineOptions width(float);
public java.util.List<org.maplibre.android.geometry.LatLng> getPoints();
public boolean equals(java.lang.Object);
public int hashCode();
~~~

## org.maplibre.android.camera.CameraPosition

~~~java
public org.maplibre.android.camera.CameraPosition(org.maplibre.android.geometry.LatLng, double, double, double, double, double, double, double[]);
public org.maplibre.android.camera.CameraPosition(org.maplibre.android.geometry.LatLng, double, double, double, double[]);
public org.maplibre.android.camera.CameraPosition(org.maplibre.android.geometry.LatLng, double, double, double);
public int describeContents();
public void writeToParcel(android.os.Parcel, int);
public java.lang.String toString();
public boolean equals(java.lang.Object);
public int hashCode();
~~~

## org.maplibre.android.camera.CameraPosition$Builder

~~~java
public org.maplibre.android.camera.CameraPosition$Builder();
public org.maplibre.android.camera.CameraPosition$Builder(org.maplibre.android.camera.CameraPosition);
public org.maplibre.android.camera.CameraPosition$Builder(android.content.res.TypedArray);
public org.maplibre.android.camera.CameraPosition$Builder(org.maplibre.android.camera.CameraUpdateFactory$CameraPositionUpdate);
public org.maplibre.android.camera.CameraPosition$Builder(org.maplibre.android.camera.CameraUpdateFactory$ZoomUpdate);
public final org.maplibre.android.camera.CameraPosition$Builder bearing(double);
public final org.maplibre.android.camera.CameraPosition$Builder target(org.maplibre.android.geometry.LatLng);
public final org.maplibre.android.camera.CameraPosition$Builder centerAltitude(double);
public final org.maplibre.android.camera.CameraPosition$Builder tilt(double);
public final org.maplibre.android.camera.CameraPosition$Builder roll(double);
public final org.maplibre.android.camera.CameraPosition$Builder fov(double);
public final org.maplibre.android.camera.CameraPosition$Builder zoom(double);
public final org.maplibre.android.camera.CameraPosition$Builder padding(double[]);
public final org.maplibre.android.camera.CameraPosition$Builder padding(double, double, double, double);
public final org.maplibre.android.camera.CameraPosition build();
~~~

## org.maplibre.android.camera.CameraPosition$Companion

~~~java
public org.maplibre.android.camera.CameraPosition$Companion(kotlin.jvm.internal.DefaultConstructorMarker);
~~~

## org.maplibre.android.camera.CameraUpdate

~~~java
public abstract org.maplibre.android.camera.CameraPosition getCameraPosition(org.maplibre.android.maps.MapLibreMap);
~~~

## org.maplibre.android.camera.CameraUpdateFactory

~~~java
public static final org.maplibre.android.camera.CameraUpdate newCameraPosition(org.maplibre.android.camera.CameraPosition);
public static final org.maplibre.android.camera.CameraUpdate newLatLng(org.maplibre.android.geometry.LatLng);
public static final org.maplibre.android.camera.CameraUpdate newLatLngBounds(org.maplibre.android.geometry.LatLngBounds, int);
public static final org.maplibre.android.camera.CameraUpdate newLatLngBounds(org.maplibre.android.geometry.LatLngBounds, double, double, int);
public static final org.maplibre.android.camera.CameraUpdate newLatLngBounds(org.maplibre.android.geometry.LatLngBounds, int, int, int, int);
public static final org.maplibre.android.camera.CameraUpdate newLatLngBounds(org.maplibre.android.geometry.LatLngBounds, double, double, int, int, int, int);
public static final org.maplibre.android.camera.CameraUpdate newLatLngZoom(org.maplibre.android.geometry.LatLng, double);
public static final org.maplibre.android.camera.CameraUpdate newLatLngPadding(org.maplibre.android.geometry.LatLng, double, double, double, double);
public static final org.maplibre.android.camera.CameraUpdate zoomBy(double, android.graphics.Point);
public static final org.maplibre.android.camera.CameraUpdate zoomBy(double);
public static final org.maplibre.android.camera.CameraUpdate zoomIn();
public static final org.maplibre.android.camera.CameraUpdate zoomOut();
public static final org.maplibre.android.camera.CameraUpdate zoomTo(double);
public static final org.maplibre.android.camera.CameraUpdate bearingTo(double);
public static final org.maplibre.android.camera.CameraUpdate tiltTo(double);
public static final org.maplibre.android.camera.CameraUpdate paddingTo(double[]);
public static final org.maplibre.android.camera.CameraUpdate paddingTo(double, double, double, double);
~~~

## org.maplibre.android.camera.CameraUpdateFactory$CameraBoundsUpdate

~~~java
public org.maplibre.android.camera.CameraUpdateFactory$CameraBoundsUpdate(org.maplibre.android.geometry.LatLngBounds, java.lang.Double, java.lang.Double, int[]);
public final org.maplibre.android.geometry.LatLngBounds getBounds();
public final int[] getPadding();
public org.maplibre.android.camera.CameraUpdateFactory$CameraBoundsUpdate(org.maplibre.android.geometry.LatLngBounds, java.lang.Double, java.lang.Double, int, int, int, int);
public org.maplibre.android.camera.CameraPosition getCameraPosition(org.maplibre.android.maps.MapLibreMap);
public boolean equals(java.lang.Object);
public int hashCode();
public java.lang.String toString();
~~~

## org.maplibre.android.camera.CameraUpdateFactory$CameraPositionUpdate

~~~java
public org.maplibre.android.camera.CameraUpdateFactory$CameraPositionUpdate(double, org.maplibre.android.geometry.LatLng, double, double, double, double, double, double[]);
public final double getBearing();
public final org.maplibre.android.geometry.LatLng getTarget();
public final double getCenterAltitude();
public final double getTilt();
public final double getRoll();
public final double getFov();
public final double getZoom();
public final double[] getPadding();
public org.maplibre.android.camera.CameraPosition getCameraPosition(org.maplibre.android.maps.MapLibreMap);
public boolean equals(java.lang.Object);
public int hashCode();
public java.lang.String toString();
~~~

## org.maplibre.android.camera.CameraUpdateFactory$ZoomUpdate

~~~java
public final int getType();
public final double getZoom();
public final float getX();
public final float getY();
public org.maplibre.android.camera.CameraUpdateFactory$ZoomUpdate(int);
public org.maplibre.android.camera.CameraUpdateFactory$ZoomUpdate(int, double);
public org.maplibre.android.camera.CameraUpdateFactory$ZoomUpdate(double, float, float);
public org.maplibre.android.camera.CameraPosition getCameraPosition(org.maplibre.android.maps.MapLibreMap);
public boolean equals(java.lang.Object);
public int hashCode();
public java.lang.String toString();
~~~

## org.maplibre.android.camera.CameraUpdateFactory$ZoomUpdate$Companion

~~~java
public org.maplibre.android.camera.CameraUpdateFactory$ZoomUpdate$Companion(kotlin.jvm.internal.DefaultConstructorMarker);
~~~

## org.maplibre.android.camera.CameraUpdateFactory$ZoomUpdate$Type

~~~java
~~~

## org.maplibre.android.geometry.LatLng

~~~java
public final double getLatitude();
public final void setLatitude(double);
public final double getLongitude();
public final void setLongitude(double);
public final double getAltitude();
public final void setAltitude(double);
public org.maplibre.android.geometry.LatLng();
public org.maplibre.android.geometry.LatLng(double, double);
public org.maplibre.android.geometry.LatLng(double, double, double);
public org.maplibre.android.geometry.LatLng(android.location.Location);
public org.maplibre.android.geometry.LatLng(org.maplibre.android.geometry.LatLng);
public org.maplibre.android.geometry.LatLng(android.os.Parcel);
public final org.maplibre.android.geometry.LatLng wrap();
public boolean equals(java.lang.Object);
public int hashCode();
public java.lang.String toString();
public int describeContents();
public void writeToParcel(android.os.Parcel, int);
public final double distanceTo(org.maplibre.android.geometry.LatLng);
~~~

## org.maplibre.android.geometry.LatLng$Companion

~~~java
public final double wrap(double, double, double);
public org.maplibre.android.geometry.LatLng$Companion(kotlin.jvm.internal.DefaultConstructorMarker);
~~~

## org.maplibre.android.geometry.LatLngBounds

~~~java
public org.maplibre.android.geometry.LatLngBounds(double, double, double, double);
public final org.maplibre.android.geometry.LatLng getCenter();
public final double getLatNorth();
public final double getLatSouth();
public final double getLonEast();
public final double getLonWest();
public final org.maplibre.android.geometry.LatLng getSouthWest();
public final org.maplibre.android.geometry.LatLng getNorthEast();
public final org.maplibre.android.geometry.LatLng getSouthEast();
public final org.maplibre.android.geometry.LatLng getNorthWest();
public final org.maplibre.android.geometry.LatLngSpan getSpan();
public final double getLatitudeSpan();
public final double getLongitudeSpan();
public final boolean isEmptySpan();
public java.lang.String toString();
public final org.maplibre.android.geometry.LatLng[] toLatLngs();
public final org.maplibre.android.geometry.LatLngBounds include(org.maplibre.android.geometry.LatLng);
public boolean equals(java.lang.Object);
public final boolean contains(org.maplibre.android.geometry.LatLng);
public final boolean contains(org.maplibre.android.geometry.LatLngBounds);
public final org.maplibre.android.geometry.LatLngBounds union(org.maplibre.android.geometry.LatLngBounds);
public final org.maplibre.android.geometry.LatLngBounds union(double, double, double, double);
public final org.maplibre.android.geometry.LatLngBounds intersect(org.maplibre.android.geometry.LatLngBounds);
public final org.maplibre.android.geometry.LatLngBounds intersect(double, double, double, double);
public int hashCode();
public int describeContents();
public void writeToParcel(android.os.Parcel, int);
public static final org.maplibre.android.geometry.LatLngBounds world();
public static final org.maplibre.android.geometry.LatLngBounds from(double, double, double, double);
public static final org.maplibre.android.geometry.LatLngBounds from(int, int, int);
~~~

## org.maplibre.android.geometry.LatLngBounds$Builder

~~~java
public org.maplibre.android.geometry.LatLngBounds$Builder();
public final org.maplibre.android.geometry.LatLngBounds build();
public final org.maplibre.android.geometry.LatLngBounds$Builder includes(java.util.List<org.maplibre.android.geometry.LatLng>);
public final org.maplibre.android.geometry.LatLngBounds$Builder include(org.maplibre.android.geometry.LatLng);
~~~

## org.maplibre.android.geometry.LatLngBounds$Companion

~~~java
public final org.maplibre.android.geometry.LatLngBounds world();
public final org.maplibre.android.geometry.LatLngBounds fromLatLngs(java.util.List<org.maplibre.android.geometry.LatLng>);
public final org.maplibre.android.geometry.LatLngBounds from(double, double, double, double);
public final org.maplibre.android.geometry.LatLngBounds from(int, int, int);
public static final void access$checkParams(org.maplibre.android.geometry.LatLngBounds$Companion, double, double, double, double);
public org.maplibre.android.geometry.LatLngBounds$Companion(kotlin.jvm.internal.DefaultConstructorMarker);
public static final org.maplibre.android.geometry.LatLngBounds access$readFromParcel(org.maplibre.android.geometry.LatLngBounds$Companion, android.os.Parcel);
~~~

## org.maplibre.android.geometry.LatLngQuad

~~~java
public org.maplibre.android.geometry.LatLngQuad(org.maplibre.android.geometry.LatLng, org.maplibre.android.geometry.LatLng, org.maplibre.android.geometry.LatLng, org.maplibre.android.geometry.LatLng);
public final org.maplibre.android.geometry.LatLng getTopLeft();
public final org.maplibre.android.geometry.LatLng getTopRight();
public final org.maplibre.android.geometry.LatLng getBottomRight();
public final org.maplibre.android.geometry.LatLng getBottomLeft();
public int describeContents();
public void writeToParcel(android.os.Parcel, int);
public boolean equals(java.lang.Object);
public int hashCode();
~~~

## org.maplibre.android.geometry.LatLngQuad$Companion

~~~java
public org.maplibre.android.geometry.LatLngQuad$Companion(kotlin.jvm.internal.DefaultConstructorMarker);
public static final org.maplibre.android.geometry.LatLngQuad access$readFromParcel(org.maplibre.android.geometry.LatLngQuad$Companion, android.os.Parcel);
~~~

## org.maplibre.android.geometry.LatLngSpan

~~~java
public final double getLatitudeSpan();
public final void setLatitudeSpan(double);
public final double getLongitudeSpan();
public final void setLongitudeSpan(double);
public org.maplibre.android.geometry.LatLngSpan(double, double);
public boolean equals(java.lang.Object);
public int describeContents();
public void writeToParcel(android.os.Parcel, int);
public int hashCode();
public org.maplibre.android.geometry.LatLngSpan(android.os.Parcel, kotlin.jvm.internal.DefaultConstructorMarker);
~~~

## org.maplibre.android.geometry.LatLngSpan$Companion

~~~java
public org.maplibre.android.geometry.LatLngSpan$Companion(kotlin.jvm.internal.DefaultConstructorMarker);
~~~

## org.maplibre.android.geometry.ProjectedMeters

~~~java
public final double getNorthing();
public final double getEasting();
public org.maplibre.android.geometry.ProjectedMeters(double, double);
public org.maplibre.android.geometry.ProjectedMeters(org.maplibre.android.geometry.ProjectedMeters);
public boolean equals(java.lang.Object);
public int hashCode();
public java.lang.String toString();
public int describeContents();
public void writeToParcel(android.os.Parcel, int);
public org.maplibre.android.geometry.ProjectedMeters(android.os.Parcel, kotlin.jvm.internal.DefaultConstructorMarker);
~~~

## org.maplibre.android.geometry.ProjectedMeters$Companion

~~~java
public org.maplibre.android.geometry.ProjectedMeters$Companion(kotlin.jvm.internal.DefaultConstructorMarker);
~~~

## org.maplibre.android.geometry.VisibleRegion

~~~java
public org.maplibre.android.geometry.VisibleRegion(org.maplibre.android.geometry.LatLng, org.maplibre.android.geometry.LatLng, org.maplibre.android.geometry.LatLng, org.maplibre.android.geometry.LatLng, org.maplibre.android.geometry.LatLngBounds);
public boolean equals(java.lang.Object);
public java.lang.String toString();
public int hashCode();
public int describeContents();
public void writeToParcel(android.os.Parcel, int);
public org.maplibre.android.geometry.VisibleRegion(android.os.Parcel, kotlin.jvm.internal.DefaultConstructorMarker);
~~~

## org.maplibre.android.geometry.VisibleRegion$Companion

~~~java
public org.maplibre.android.geometry.VisibleRegion$Companion(kotlin.jvm.internal.DefaultConstructorMarker);
~~~

## org.maplibre.android.http.HttpIdentifier

~~~java
public static java.lang.String getIdentifier();
~~~

## org.maplibre.android.http.HttpLogger

~~~java
public static void logFailure(int, java.lang.String, java.lang.String);
public static void log(int, java.lang.String);
~~~

## org.maplibre.android.http.HttpRequest

~~~java
public abstract void executeRequest(org.maplibre.android.http.HttpResponder, long, java.lang.String, java.lang.String, java.lang.String, java.lang.String, boolean);
public abstract void cancelRequest();
~~~

## org.maplibre.android.http.HttpRequestUrl

~~~java
public static java.lang.String buildResourceUrl(java.lang.String, java.lang.String, int, boolean);
~~~

## org.maplibre.android.http.HttpResponder

~~~java
public abstract void onResponse(int, java.lang.String, java.lang.String, java.lang.String, java.lang.String, java.lang.String, java.lang.String, byte[]);
public abstract void handleFailure(int, java.lang.String);
~~~

## org.maplibre.android.http.LocalRequestTask$OnLocalRequestResponse

~~~java
public abstract void onResponse(byte[]);
~~~

## org.maplibre.android.http.NativeHttpRequest

~~~java
public void cancel();
public void onResponse(int, java.lang.String, java.lang.String, java.lang.String, java.lang.String, java.lang.String, java.lang.String, byte[]);
public void handleFailure(int, java.lang.String);
~~~

## org.maplibre.android.location.CompassEngine

~~~java
public abstract void addCompassListener(org.maplibre.android.location.CompassListener);
public abstract void removeCompassListener(org.maplibre.android.location.CompassListener);
public abstract float getLastHeading();
public abstract int getLastAccuracySensorStatus();
~~~

## org.maplibre.android.location.CompassListener

~~~java
public abstract void onCompassChanged(float);
public abstract void onCompassAccuracyChange(int);
~~~

## org.maplibre.android.location.LocationComponent

~~~java
public org.maplibre.android.location.LocationComponent(org.maplibre.android.maps.MapLibreMap, org.maplibre.android.maps.Transform, java.util.List<org.maplibre.android.maps.MapLibreMap$OnDeveloperAnimationListener>);
public void activateLocationComponent(org.maplibre.android.location.LocationComponentActivationOptions);
public void setLocationComponentEnabled(boolean);
public boolean isLocationComponentEnabled();
public void setCameraMode(int);
public void setCameraMode(int, org.maplibre.android.location.OnLocationCameraTransitionListener);
public void setCameraMode(int, long, java.lang.Double, java.lang.Double, java.lang.Double, org.maplibre.android.location.OnLocationCameraTransitionListener);
public int getCameraMode();
public void setRenderMode(int);
public int getRenderMode();
public org.maplibre.android.location.LocationComponentOptions getLocationComponentOptions();
public void applyStyle(android.content.Context, int);
public void applyStyle(org.maplibre.android.location.LocationComponentOptions);
public void zoomWhileTracking(double, long, org.maplibre.android.maps.MapLibreMap$CancelableCallback);
public void zoomWhileTracking(double, long);
public void zoomWhileTracking(double);
public void cancelZoomWhileTrackingAnimation();
public void paddingWhileTracking(double[]);
public void paddingWhileTracking(double[], long);
public void paddingWhileTracking(double[], long, org.maplibre.android.maps.MapLibreMap$CancelableCallback);
public void cancelPaddingWhileTrackingAnimation();
public void tiltWhileTracking(double, long, org.maplibre.android.maps.MapLibreMap$CancelableCallback);
public void tiltWhileTracking(double, long);
public void tiltWhileTracking(double);
public void cancelTiltWhileTrackingAnimation();
public void forceLocationUpdate(android.location.Location);
public void forceLocationUpdate(java.util.List<android.location.Location>, boolean);
public void setMaxAnimationFps(int);
public void setLocationEngine(org.maplibre.android.location.engine.LocationEngine);
public void setLocationEngineRequest(org.maplibre.android.location.engine.LocationEngineRequest);
public org.maplibre.android.location.engine.LocationEngineRequest getLocationEngineRequest();
public org.maplibre.android.location.engine.LocationEngine getLocationEngine();
public void setCompassEngine(org.maplibre.android.location.CompassEngine);
public org.maplibre.android.location.CompassEngine getCompassEngine();
public android.location.Location getLastKnownLocation();
public void addOnLocationClickListener(org.maplibre.android.location.OnLocationClickListener);
public void removeOnLocationClickListener(org.maplibre.android.location.OnLocationClickListener);
public void addOnLocationLongClickListener(org.maplibre.android.location.OnLocationLongClickListener);
public void removeOnLocationLongClickListener(org.maplibre.android.location.OnLocationLongClickListener);
public void addOnCameraTrackingChangedListener(org.maplibre.android.location.OnCameraTrackingChangedListener);
public void removeOnCameraTrackingChangedListener(org.maplibre.android.location.OnCameraTrackingChangedListener);
public void addOnRenderModeChangedListener(org.maplibre.android.location.OnRenderModeChangedListener);
public void removeRenderModeChangedListener(org.maplibre.android.location.OnRenderModeChangedListener);
public void addOnLocationStaleListener(org.maplibre.android.location.OnLocationStaleListener);
public void removeOnLocationStaleListener(org.maplibre.android.location.OnLocationStaleListener);
public void onStart();
public void onStop();
public void onDestroy();
public void onStartLoadingMap();
public void onFinishLoadingStyle();
public boolean isLocationComponentActivated();
~~~

## org.maplibre.android.location.LocationComponentActivationOptions

~~~java
public static org.maplibre.android.location.LocationComponentActivationOptions$Builder builder(android.content.Context, org.maplibre.android.maps.Style);
public android.content.Context context();
public org.maplibre.android.maps.Style style();
public org.maplibre.android.location.engine.LocationEngine locationEngine();
public org.maplibre.android.location.engine.LocationEngineRequest locationEngineRequest();
public org.maplibre.android.location.LocationComponentOptions locationComponentOptions();
public int styleRes();
public boolean useDefaultLocationEngine();
public boolean useSpecializedLocationLayer();
~~~

## org.maplibre.android.location.LocationComponentActivationOptions$Builder

~~~java
public org.maplibre.android.location.LocationComponentActivationOptions$Builder(android.content.Context, org.maplibre.android.maps.Style);
public org.maplibre.android.location.LocationComponentActivationOptions$Builder locationEngine(org.maplibre.android.location.engine.LocationEngine);
public org.maplibre.android.location.LocationComponentActivationOptions$Builder locationEngineRequest(org.maplibre.android.location.engine.LocationEngineRequest);
public org.maplibre.android.location.LocationComponentActivationOptions$Builder locationComponentOptions(org.maplibre.android.location.LocationComponentOptions);
public org.maplibre.android.location.LocationComponentActivationOptions$Builder styleRes(int);
public org.maplibre.android.location.LocationComponentActivationOptions$Builder useDefaultLocationEngine(boolean);
public org.maplibre.android.location.LocationComponentActivationOptions$Builder useSpecializedLocationLayer(boolean);
public org.maplibre.android.location.LocationComponentActivationOptions build();
~~~

## org.maplibre.android.location.LocationComponentConstants

~~~java
~~~

## org.maplibre.android.location.LocationComponentOptions

~~~java
public org.maplibre.android.location.LocationComponentOptions(float, int, int, java.lang.String, int, java.lang.String, int, java.lang.String, int, java.lang.String, int, java.lang.String, int, java.lang.String, java.lang.Integer, java.lang.Integer, java.lang.Integer, java.lang.Integer, java.lang.Integer, float, boolean, long, int[], float, float, boolean, float, float, android.graphics.RectF, java.lang.String, java.lang.String, boolean, float, boolean, boolean, java.lang.Boolean, java.lang.Boolean, java.lang.Integer, float, float, float, android.view.animation.Interpolator);
public static org.maplibre.android.location.LocationComponentOptions createFromAttributes(android.content.Context, int);
public org.maplibre.android.location.LocationComponentOptions$Builder toBuilder();
public static org.maplibre.android.location.LocationComponentOptions$Builder builder(android.content.Context);
public float accuracyAlpha();
public int accuracyColor();
public int backgroundDrawableStale();
public java.lang.String backgroundStaleName();
public int foregroundDrawableStale();
public java.lang.String foregroundStaleName();
public int gpsDrawable();
public java.lang.String gpsName();
public int foregroundDrawable();
public java.lang.String foregroundName();
public int backgroundDrawable();
public java.lang.String backgroundName();
public int bearingDrawable();
public java.lang.String bearingName();
public java.lang.Integer bearingTintColor();
public java.lang.Integer foregroundTintColor();
public java.lang.Integer backgroundTintColor();
public java.lang.Integer foregroundStaleTintColor();
public java.lang.Integer backgroundStaleTintColor();
public float elevation();
public boolean enableStaleState();
public long staleStateTimeout();
public int[] padding();
public float maxZoomIconScale();
public float minZoomIconScale();
public boolean trackingGesturesManagement();
public float trackingInitialMoveThreshold();
public float trackingMultiFingerMoveThreshold();
public android.graphics.RectF trackingMultiFingerProtectedMoveArea();
public java.lang.String layerAbove();
public java.lang.String layerBelow();
public boolean bearingOnTop();
public float trackingAnimationDurationMultiplier();
public boolean compassAnimationEnabled();
public boolean accuracyAnimationEnabled();
public java.lang.Boolean pulseEnabled();
public java.lang.Boolean pulseFadeEnabled();
public java.lang.Integer pulseColor();
public float pulseSingleDuration();
public float pulseMaxRadius();
public float pulseAlpha();
public android.view.animation.Interpolator pulseInterpolator();
public java.lang.String toString();
public boolean equals(java.lang.Object);
public int hashCode();
public int describeContents();
public void writeToParcel(android.os.Parcel, int);
~~~

## org.maplibre.android.location.LocationComponentOptions$Builder

~~~java
public org.maplibre.android.location.LocationComponentOptions build();
public org.maplibre.android.location.LocationComponentOptions$Builder accuracyAlpha(float);
public org.maplibre.android.location.LocationComponentOptions$Builder accuracyColor(int);
public org.maplibre.android.location.LocationComponentOptions$Builder backgroundDrawableStale(int);
public org.maplibre.android.location.LocationComponentOptions$Builder backgroundStaleName(java.lang.String);
public org.maplibre.android.location.LocationComponentOptions$Builder foregroundDrawableStale(int);
public org.maplibre.android.location.LocationComponentOptions$Builder foregroundStaleName(java.lang.String);
public org.maplibre.android.location.LocationComponentOptions$Builder gpsDrawable(int);
public org.maplibre.android.location.LocationComponentOptions$Builder gpsName(java.lang.String);
public org.maplibre.android.location.LocationComponentOptions$Builder foregroundDrawable(int);
public org.maplibre.android.location.LocationComponentOptions$Builder foregroundName(java.lang.String);
public org.maplibre.android.location.LocationComponentOptions$Builder backgroundDrawable(int);
public org.maplibre.android.location.LocationComponentOptions$Builder backgroundName(java.lang.String);
public org.maplibre.android.location.LocationComponentOptions$Builder bearingDrawable(int);
public org.maplibre.android.location.LocationComponentOptions$Builder bearingName(java.lang.String);
public org.maplibre.android.location.LocationComponentOptions$Builder bearingTintColor(java.lang.Integer);
public org.maplibre.android.location.LocationComponentOptions$Builder foregroundTintColor(java.lang.Integer);
public org.maplibre.android.location.LocationComponentOptions$Builder backgroundTintColor(java.lang.Integer);
public org.maplibre.android.location.LocationComponentOptions$Builder foregroundStaleTintColor(java.lang.Integer);
public org.maplibre.android.location.LocationComponentOptions$Builder backgroundStaleTintColor(java.lang.Integer);
public org.maplibre.android.location.LocationComponentOptions$Builder elevation(float);
public org.maplibre.android.location.LocationComponentOptions$Builder enableStaleState(boolean);
public org.maplibre.android.location.LocationComponentOptions$Builder staleStateTimeout(long);
public org.maplibre.android.location.LocationComponentOptions$Builder padding(int[]);
public org.maplibre.android.location.LocationComponentOptions$Builder maxZoomIconScale(float);
public org.maplibre.android.location.LocationComponentOptions$Builder minZoomIconScale(float);
public org.maplibre.android.location.LocationComponentOptions$Builder trackingGesturesManagement(boolean);
public org.maplibre.android.location.LocationComponentOptions$Builder trackingInitialMoveThreshold(float);
public org.maplibre.android.location.LocationComponentOptions$Builder trackingMultiFingerMoveThreshold(float);
public org.maplibre.android.location.LocationComponentOptions$Builder trackingMultiFingerProtectedMoveArea(android.graphics.RectF);
public org.maplibre.android.location.LocationComponentOptions$Builder layerAbove(java.lang.String);
public org.maplibre.android.location.LocationComponentOptions$Builder layerBelow(java.lang.String);
public org.maplibre.android.location.LocationComponentOptions$Builder bearingOnTop(boolean);
public org.maplibre.android.location.LocationComponentOptions$Builder trackingAnimationDurationMultiplier(float);
public org.maplibre.android.location.LocationComponentOptions$Builder compassAnimationEnabled(java.lang.Boolean);
public org.maplibre.android.location.LocationComponentOptions$Builder accuracyAnimationEnabled(boolean);
public org.maplibre.android.location.LocationComponentOptions$Builder pulseEnabled(boolean);
public org.maplibre.android.location.LocationComponentOptions$Builder pulseFadeEnabled(boolean);
public org.maplibre.android.location.LocationComponentOptions$Builder pulseColor(int);
public org.maplibre.android.location.LocationComponentOptions$Builder pulseSingleDuration(float);
public org.maplibre.android.location.LocationComponentOptions$Builder pulseMaxRadius(float);
public org.maplibre.android.location.LocationComponentOptions$Builder pulseAlpha(float);
public org.maplibre.android.location.LocationComponentOptions$Builder pulseInterpolator(android.view.animation.Interpolator);
~~~

## org.maplibre.android.location.MapLibreAnimator

~~~java
public org.maplibre.android.location.MapLibreAnimator(K[], org.maplibre.android.location.MapLibreAnimator$AnimationsValueChangeListener<K>, int);
public org.maplibre.android.location.MapLibreAnimator(org.maplibre.android.location.MapLibreAnimator$AnimationsValueChangeListener<K>, K, K, double, long);
public void onAnimationUpdate(android.animation.ValueAnimator);
public void makeInvalid();
~~~

## org.maplibre.android.location.MapLibreAnimatorListener

~~~java
public org.maplibre.android.location.MapLibreAnimatorListener(org.maplibre.android.maps.MapLibreMap$CancelableCallback);
public void onAnimationCancel(android.animation.Animator);
public void onAnimationEnd(android.animation.Animator);
~~~

## org.maplibre.android.location.MapLibrePaddingAnimator

~~~java
public org.maplibre.android.location.MapLibrePaddingAnimator(double[][], org.maplibre.android.location.MapLibreAnimator$AnimationsValueChangeListener<double[]>, org.maplibre.android.maps.MapLibreMap$CancelableCallback);
public android.animation.TypeEvaluator<double[]> provideEvaluator();
~~~

## org.maplibre.android.location.OnCameraTrackingChangedListener

~~~java
public abstract void onCameraTrackingDismissed();
public abstract void onCameraTrackingChanged(int);
~~~

## org.maplibre.android.location.OnLocationCameraTransitionListener

~~~java
public abstract void onLocationCameraTransitionFinished(int);
public abstract void onLocationCameraTransitionCanceled(int);
~~~

## org.maplibre.android.location.OnLocationClickListener

~~~java
public abstract void onLocationComponentClick();
~~~

## org.maplibre.android.location.OnLocationLongClickListener

~~~java
public abstract void onLocationComponentLongClick();
~~~

## org.maplibre.android.location.OnLocationStaleListener

~~~java
public abstract void onStaleStateChange(boolean);
~~~

## org.maplibre.android.location.OnRenderModeChangedListener

~~~java
public abstract void onRenderModeChanged(int);
~~~

## org.maplibre.android.location.PaddingEvaluator

~~~java
public org.maplibre.android.location.PaddingEvaluator();
public double[] evaluate(float, double[], double[]);
public java.lang.Object evaluate(float, java.lang.Object, java.lang.Object);
~~~

## org.maplibre.android.location.PulsingLocationCircleAnimator

~~~java
public org.maplibre.android.location.PulsingLocationCircleAnimator(org.maplibre.android.location.MapLibreAnimator$AnimationsValueChangeListener, int, float);
~~~

## org.maplibre.android.location.Utils

~~~java
public static float shortestRotation(float, float);
public static float normalize(float);
~~~

## org.maplibre.android.location.engine.AndroidLocationEngineImpl

~~~java
public org.maplibre.android.location.engine.AndroidLocationEngineImpl(android.content.Context);
public android.location.LocationListener createListener(org.maplibre.android.location.engine.LocationEngineCallback<org.maplibre.android.location.engine.LocationEngineResult>);
public void getLastLocation(org.maplibre.android.location.engine.LocationEngineCallback<org.maplibre.android.location.engine.LocationEngineResult>) throws java.lang.SecurityException;
public void requestLocationUpdates(org.maplibre.android.location.engine.LocationEngineRequest, android.location.LocationListener, android.os.Looper) throws java.lang.SecurityException;
public void requestLocationUpdates(org.maplibre.android.location.engine.LocationEngineRequest, android.app.PendingIntent) throws java.lang.SecurityException;
public void removeLocationUpdates(android.location.LocationListener);
public void removeLocationUpdates(android.app.PendingIntent);
public void removeLocationUpdates(java.lang.Object);
public void requestLocationUpdates(org.maplibre.android.location.engine.LocationEngineRequest, java.lang.Object, android.os.Looper) throws java.lang.SecurityException;
public java.lang.Object createListener(org.maplibre.android.location.engine.LocationEngineCallback);
~~~

## org.maplibre.android.location.engine.LocationEngine

~~~java
public abstract void getLastLocation(org.maplibre.android.location.engine.LocationEngineCallback<org.maplibre.android.location.engine.LocationEngineResult>) throws java.lang.SecurityException;
public abstract void requestLocationUpdates(org.maplibre.android.location.engine.LocationEngineRequest, org.maplibre.android.location.engine.LocationEngineCallback<org.maplibre.android.location.engine.LocationEngineResult>, android.os.Looper) throws java.lang.SecurityException;
public abstract void requestLocationUpdates(org.maplibre.android.location.engine.LocationEngineRequest, android.app.PendingIntent) throws java.lang.SecurityException;
public abstract void removeLocationUpdates(org.maplibre.android.location.engine.LocationEngineCallback<org.maplibre.android.location.engine.LocationEngineResult>);
public abstract void removeLocationUpdates(android.app.PendingIntent);
~~~

## org.maplibre.android.location.engine.LocationEngineCallback

~~~java
public abstract void onSuccess(T);
public abstract void onFailure(java.lang.Exception);
~~~

## org.maplibre.android.location.engine.LocationEngineDefault

~~~java
public final org.maplibre.android.location.engine.LocationEngine getDefaultLocationEngine(android.content.Context);
~~~

## org.maplibre.android.location.engine.LocationEngineImpl

~~~java
public abstract T createListener(org.maplibre.android.location.engine.LocationEngineCallback<org.maplibre.android.location.engine.LocationEngineResult>);
public abstract void getLastLocation(org.maplibre.android.location.engine.LocationEngineCallback<org.maplibre.android.location.engine.LocationEngineResult>) throws java.lang.SecurityException;
public abstract void requestLocationUpdates(org.maplibre.android.location.engine.LocationEngineRequest, T, android.os.Looper) throws java.lang.SecurityException;
public abstract void requestLocationUpdates(org.maplibre.android.location.engine.LocationEngineRequest, android.app.PendingIntent) throws java.lang.SecurityException;
public abstract void removeLocationUpdates(T);
public abstract void removeLocationUpdates(android.app.PendingIntent);
~~~

## org.maplibre.android.location.engine.LocationEngineProxy

~~~java
public org.maplibre.android.location.engine.LocationEngineProxy(org.maplibre.android.location.engine.LocationEngineImpl<T>);
public void getLastLocation(org.maplibre.android.location.engine.LocationEngineCallback<org.maplibre.android.location.engine.LocationEngineResult>) throws java.lang.SecurityException;
public void requestLocationUpdates(org.maplibre.android.location.engine.LocationEngineRequest, org.maplibre.android.location.engine.LocationEngineCallback<org.maplibre.android.location.engine.LocationEngineResult>, android.os.Looper) throws java.lang.SecurityException;
public void requestLocationUpdates(org.maplibre.android.location.engine.LocationEngineRequest, android.app.PendingIntent) throws java.lang.SecurityException;
public void removeLocationUpdates(org.maplibre.android.location.engine.LocationEngineCallback<org.maplibre.android.location.engine.LocationEngineResult>);
public void removeLocationUpdates(android.app.PendingIntent);
~~~

## org.maplibre.android.location.engine.LocationEngineRequest

~~~java
public long getInterval();
public int getPriority();
public float getDisplacement();
public long getMaxWaitTime();
public long getFastestInterval();
public boolean equals(java.lang.Object);
public int hashCode();
~~~

## org.maplibre.android.location.engine.LocationEngineRequest$Builder

~~~java
public org.maplibre.android.location.engine.LocationEngineRequest$Builder(long);
public org.maplibre.android.location.engine.LocationEngineRequest$Builder setPriority(int);
public org.maplibre.android.location.engine.LocationEngineRequest$Builder setDisplacement(float);
public org.maplibre.android.location.engine.LocationEngineRequest$Builder setMaxWaitTime(long);
public org.maplibre.android.location.engine.LocationEngineRequest$Builder setFastestInterval(long);
public org.maplibre.android.location.engine.LocationEngineRequest build();
~~~

## org.maplibre.android.location.engine.LocationEngineResult

~~~java
public static org.maplibre.android.location.engine.LocationEngineResult create(android.location.Location);
public static org.maplibre.android.location.engine.LocationEngineResult create(java.util.List<android.location.Location>);
public android.location.Location getLastLocation();
public java.util.List<android.location.Location> getLocations();
public static org.maplibre.android.location.engine.LocationEngineResult extractResult(android.content.Intent);
~~~

## org.maplibre.android.location.engine.MapLibreFusedLocationEngineImpl

~~~java
public org.maplibre.android.location.engine.MapLibreFusedLocationEngineImpl(android.content.Context);
public android.location.LocationListener createListener(org.maplibre.android.location.engine.LocationEngineCallback<org.maplibre.android.location.engine.LocationEngineResult>);
public void getLastLocation(org.maplibre.android.location.engine.LocationEngineCallback<org.maplibre.android.location.engine.LocationEngineResult>) throws java.lang.SecurityException;
public void requestLocationUpdates(org.maplibre.android.location.engine.LocationEngineRequest, android.location.LocationListener, android.os.Looper) throws java.lang.SecurityException;
public void requestLocationUpdates(org.maplibre.android.location.engine.LocationEngineRequest, android.app.PendingIntent) throws java.lang.SecurityException;
public void requestLocationUpdates(org.maplibre.android.location.engine.LocationEngineRequest, java.lang.Object, android.os.Looper) throws java.lang.SecurityException;
public java.lang.Object createListener(org.maplibre.android.location.engine.LocationEngineCallback);
~~~

## org.maplibre.android.location.modes.CameraMode

~~~java
~~~

## org.maplibre.android.location.modes.CameraMode$Mode

~~~java
~~~

## org.maplibre.android.location.modes.RenderMode

~~~java
~~~

## org.maplibre.android.location.modes.RenderMode$Mode

~~~java
~~~

## org.maplibre.android.location.permissions.PermissionsListener

~~~java
public abstract void onExplanationNeeded(java.util.List<java.lang.String>);
public abstract void onPermissionResult(boolean);
~~~

## org.maplibre.android.location.permissions.PermissionsManager

~~~java
public org.maplibre.android.location.permissions.PermissionsManager(org.maplibre.android.location.permissions.PermissionsListener);
public org.maplibre.android.location.permissions.PermissionsListener getListener();
public void setListener(org.maplibre.android.location.permissions.PermissionsListener);
public static boolean isBackgroundLocationPermissionGranted(android.content.Context);
public static boolean areLocationPermissionsGranted(android.content.Context);
public static boolean areRuntimePermissionsRequired();
public void requestLocationPermissions(android.app.Activity);
public void onRequestPermissionsResult(int, java.lang.String[], int[]);
~~~

## org.maplibre.android.maps.AttributionDialogManager

~~~java
public org.maplibre.android.maps.AttributionDialogManager(android.content.Context, org.maplibre.android.maps.MapLibreMap);
public void onClick(android.view.View);
public void onClick(android.content.DialogInterface, int);
public void onStop();
~~~

## org.maplibre.android.maps.FocalPointChangeListener

~~~java
public abstract void onFocalPointChanged(android.graphics.PointF);
~~~

## org.maplibre.android.maps.Image

~~~java
public org.maplibre.android.maps.Image(byte[], float, java.lang.String, int, int, boolean);
public org.maplibre.android.maps.Image(byte[], float, java.lang.String, int, int, boolean, float[], float[], float[]);
~~~

## org.maplibre.android.maps.ImageContent

~~~java
public org.maplibre.android.maps.ImageContent(float, float, float, float);
public float[] getContentArray();
public boolean equals(java.lang.Object);
public int hashCode();
public java.lang.String toString();
~~~

## org.maplibre.android.maps.ImageStretches

~~~java
public org.maplibre.android.maps.ImageStretches(float, float);
public float getFirst();
public float getSecond();
public boolean equals(java.lang.Object);
public int hashCode();
public java.lang.String toString();
~~~

## org.maplibre.android.maps.MapFragment

~~~java
public org.maplibre.android.maps.MapFragment();
public static org.maplibre.android.maps.MapFragment newInstance();
public static org.maplibre.android.maps.MapFragment newInstance(org.maplibre.android.maps.MapLibreMapOptions);
public void onInflate(android.content.Context, android.util.AttributeSet, android.os.Bundle);
public void onAttach(android.content.Context);
public android.view.View onCreateView(android.view.LayoutInflater, android.view.ViewGroup, android.os.Bundle);
public void onViewCreated(android.view.View, android.os.Bundle);
public void onMapReady(org.maplibre.android.maps.MapLibreMap);
public void onStart();
public void onResume();
public void onPause();
public void onSaveInstanceState(android.os.Bundle);
public void onStop();
public void onLowMemory();
public void onDestroyView();
public void onDestroy();
public void getMapAsync(org.maplibre.android.maps.OnMapReadyCallback);
~~~

## org.maplibre.android.maps.MapFragment$OnMapViewReadyCallback

~~~java
public abstract void onMapViewReady(org.maplibre.android.maps.MapView);
~~~

## org.maplibre.android.maps.MapLibreMap

~~~java
public void triggerRepaint();
public boolean isRenderingStatsViewEnabled();
public void enableRenderingStatsView(boolean);
public void setFrustumOffset(android.graphics.RectF);
public void setSwapBehaviorFlush(boolean);
public void getStyle(org.maplibre.android.maps.Style$OnStyleLoaded);
public org.maplibre.android.maps.Style getStyle();
public void setPrefetchesTiles(boolean);
public boolean getPrefetchesTiles();
public void setPrefetchZoomDelta(int);
public int getPrefetchZoomDelta();
public void setTileCacheEnabled(boolean);
public boolean getTileCacheEnabled();
public void setTileLodMinRadius(double);
public double getTileLodMinRadius();
public void setTileLodScale(double);
public double getTileLodScale();
public void setTileLodPitchThreshold(double);
public double getTileLodPitchThreshold();
public void setTileLodZoomShift(double);
public double getTileLodZoomShift();
public void setMinZoomPreference(double);
public double getMinZoomLevel();
public void setMaxZoomPreference(double);
public double getMaxZoomLevel();
public void setMinPitchPreference(double);
public double getMinPitch();
public void setMaxPitchPreference(double);
public double getMaxPitch();
public org.maplibre.android.maps.UiSettings getUiSettings();
public org.maplibre.android.maps.Projection getProjection();
public void cancelTransitions();
public final org.maplibre.android.camera.CameraPosition getCameraPosition();
public void setCameraPosition(org.maplibre.android.camera.CameraPosition);
public final void moveCamera(org.maplibre.android.camera.CameraUpdate);
public final void moveCamera(org.maplibre.android.camera.CameraUpdate, org.maplibre.android.maps.MapLibreMap$CancelableCallback);
public final void easeCamera(org.maplibre.android.camera.CameraUpdate);
public final void easeCamera(org.maplibre.android.camera.CameraUpdate, org.maplibre.android.maps.MapLibreMap$CancelableCallback);
public final void easeCamera(org.maplibre.android.camera.CameraUpdate, int);
public final void easeCamera(org.maplibre.android.camera.CameraUpdate, int, org.maplibre.android.maps.MapLibreMap$CancelableCallback);
public final void easeCamera(org.maplibre.android.camera.CameraUpdate, int, boolean);
public final void easeCamera(org.maplibre.android.camera.CameraUpdate, int, boolean, org.maplibre.android.maps.MapLibreMap$CancelableCallback);
public final void animateCamera(org.maplibre.android.camera.CameraUpdate);
public final void animateCamera(org.maplibre.android.camera.CameraUpdate, org.maplibre.android.maps.MapLibreMap$CancelableCallback);
public final void animateCamera(org.maplibre.android.camera.CameraUpdate, int);
public final void animateCamera(org.maplibre.android.camera.CameraUpdate, int, org.maplibre.android.maps.MapLibreMap$CancelableCallback);
public void scrollBy(float, float);
public void scrollBy(float, float, long);
public double getZoom();
public void setZoom(double, android.graphics.PointF, long);
public void resetNorth();
public void setFocalBearing(double, float, float, long);
public float getHeight();
public float getWidth();
public void setOfflineRegionDefinition(org.maplibre.android.offline.OfflineRegionDefinition);
public void setOfflineRegionDefinition(org.maplibre.android.offline.OfflineRegionDefinition, org.maplibre.android.maps.Style$OnStyleLoaded);
public boolean isDebugActive();
public void setDebugActive(boolean);
public void cycleDebugOptions();
public java.lang.String[] getActionJournalLogFiles();
public java.lang.String[] getActionJournalLog();
public void clearActionJournalLog();
public void setStyle(java.lang.String);
public void setStyle(java.lang.String, org.maplibre.android.maps.Style$OnStyleLoaded);
public void setStyle(org.maplibre.android.maps.Style$Builder);
public void setStyle(org.maplibre.android.maps.Style$Builder, org.maplibre.android.maps.Style$OnStyleLoaded);
public org.maplibre.android.annotations.Marker addMarker(org.maplibre.android.annotations.MarkerOptions);
public org.maplibre.android.annotations.Marker addMarker(org.maplibre.android.annotations.BaseMarkerOptions);
public java.util.List<org.maplibre.android.annotations.Marker> addMarkers(java.util.List<? extends org.maplibre.android.annotations.BaseMarkerOptions>);
public void updateMarker(org.maplibre.android.annotations.Marker);
public org.maplibre.android.annotations.Polyline addPolyline(org.maplibre.android.annotations.PolylineOptions);
public java.util.List<org.maplibre.android.annotations.Polyline> addPolylines(java.util.List<org.maplibre.android.annotations.PolylineOptions>);
public void updatePolyline(org.maplibre.android.annotations.Polyline);
public org.maplibre.android.annotations.Polygon addPolygon(org.maplibre.android.annotations.PolygonOptions);
public java.util.List<org.maplibre.android.annotations.Polygon> addPolygons(java.util.List<org.maplibre.android.annotations.PolygonOptions>);
public void updatePolygon(org.maplibre.android.annotations.Polygon);
public void removeMarker(org.maplibre.android.annotations.Marker);
public void removePolyline(org.maplibre.android.annotations.Polyline);
public void removePolygon(org.maplibre.android.annotations.Polygon);
public void removeAnnotation(org.maplibre.android.annotations.Annotation);
public void removeAnnotation(long);
public void removeAnnotations(java.util.List<? extends org.maplibre.android.annotations.Annotation>);
public void removeAnnotations();
public void clear();
public org.maplibre.android.annotations.Annotation getAnnotation(long);
public java.util.List<org.maplibre.android.annotations.Annotation> getAnnotations();
public java.util.List<org.maplibre.android.annotations.Marker> getMarkers();
public java.util.List<org.maplibre.android.annotations.Polygon> getPolygons();
public java.util.List<org.maplibre.android.annotations.Polyline> getPolylines();
public void setOnMarkerClickListener(org.maplibre.android.maps.MapLibreMap$OnMarkerClickListener);
public void setOnPolygonClickListener(org.maplibre.android.maps.MapLibreMap$OnPolygonClickListener);
public void setOnPolylineClickListener(org.maplibre.android.maps.MapLibreMap$OnPolylineClickListener);
public void selectMarker(org.maplibre.android.annotations.Marker);
public void deselectMarkers();
public void deselectMarker(org.maplibre.android.annotations.Marker);
public java.util.List<org.maplibre.android.annotations.Marker> getSelectedMarkers();
public void setInfoWindowAdapter(org.maplibre.android.maps.MapLibreMap$InfoWindowAdapter);
public org.maplibre.android.maps.MapLibreMap$InfoWindowAdapter getInfoWindowAdapter();
public void setAllowConcurrentMultipleOpenInfoWindows(boolean);
public boolean isAllowConcurrentMultipleOpenInfoWindows();
public void setLatLngBoundsForCameraTarget(org.maplibre.android.geometry.LatLngBounds);
public org.maplibre.android.camera.CameraPosition getCameraForLatLngBounds(org.maplibre.android.geometry.LatLngBounds);
public org.maplibre.android.camera.CameraPosition getCameraForLatLngBounds(org.maplibre.android.geometry.LatLngBounds, int[]);
public org.maplibre.android.camera.CameraPosition getCameraForLatLngBounds(org.maplibre.android.geometry.LatLngBounds, double, double);
public org.maplibre.android.camera.CameraPosition getCameraForLatLngBounds(org.maplibre.android.geometry.LatLngBounds, int[], double, double);
public org.maplibre.android.camera.CameraPosition getCameraForGeometry(org.maplibre.geojson.Geometry);
public org.maplibre.android.camera.CameraPosition getCameraForGeometry(org.maplibre.geojson.Geometry, int[]);
public org.maplibre.android.camera.CameraPosition getCameraForGeometry(org.maplibre.geojson.Geometry, double, double);
public org.maplibre.android.camera.CameraPosition getCameraForGeometry(org.maplibre.geojson.Geometry, int[], double, double);
public void setPadding(int, int, int, int);
public int[] getPadding();
public void addOnCameraIdleListener(org.maplibre.android.maps.MapLibreMap$OnCameraIdleListener);
public void removeOnCameraIdleListener(org.maplibre.android.maps.MapLibreMap$OnCameraIdleListener);
public void addOnCameraMoveCancelListener(org.maplibre.android.maps.MapLibreMap$OnCameraMoveCanceledListener);
public void removeOnCameraMoveCancelListener(org.maplibre.android.maps.MapLibreMap$OnCameraMoveCanceledListener);
public void addOnCameraMoveStartedListener(org.maplibre.android.maps.MapLibreMap$OnCameraMoveStartedListener);
public void removeOnCameraMoveStartedListener(org.maplibre.android.maps.MapLibreMap$OnCameraMoveStartedListener);
public void addOnCameraMoveListener(org.maplibre.android.maps.MapLibreMap$OnCameraMoveListener);
public void removeOnCameraMoveListener(org.maplibre.android.maps.MapLibreMap$OnCameraMoveListener);
public void setOnFpsChangedListener(org.maplibre.android.maps.MapLibreMap$OnFpsChangedListener);
public void addOnFlingListener(org.maplibre.android.maps.MapLibreMap$OnFlingListener);
public void removeOnFlingListener(org.maplibre.android.maps.MapLibreMap$OnFlingListener);
public void addOnMoveListener(org.maplibre.android.maps.MapLibreMap$OnMoveListener);
public void removeOnMoveListener(org.maplibre.android.maps.MapLibreMap$OnMoveListener);
public void addOnRotateListener(org.maplibre.android.maps.MapLibreMap$OnRotateListener);
public void removeOnRotateListener(org.maplibre.android.maps.MapLibreMap$OnRotateListener);
public void addOnScaleListener(org.maplibre.android.maps.MapLibreMap$OnScaleListener);
public void removeOnScaleListener(org.maplibre.android.maps.MapLibreMap$OnScaleListener);
public void addOnShoveListener(org.maplibre.android.maps.MapLibreMap$OnShoveListener);
public void removeOnShoveListener(org.maplibre.android.maps.MapLibreMap$OnShoveListener);
public void setGesturesManager(org.maplibre.android.gestures.AndroidGesturesManager, boolean, boolean);
public org.maplibre.android.gestures.AndroidGesturesManager getGesturesManager();
public void cancelAllVelocityAnimations();
public void addOnMapClickListener(org.maplibre.android.maps.MapLibreMap$OnMapClickListener);
public void removeOnMapClickListener(org.maplibre.android.maps.MapLibreMap$OnMapClickListener);
public void addOnMapLongClickListener(org.maplibre.android.maps.MapLibreMap$OnMapLongClickListener);
public void removeOnMapLongClickListener(org.maplibre.android.maps.MapLibreMap$OnMapLongClickListener);
public void setOnInfoWindowClickListener(org.maplibre.android.maps.MapLibreMap$OnInfoWindowClickListener);
public org.maplibre.android.maps.MapLibreMap$OnInfoWindowClickListener getOnInfoWindowClickListener();
public void setOnInfoWindowLongClickListener(org.maplibre.android.maps.MapLibreMap$OnInfoWindowLongClickListener);
public org.maplibre.android.maps.MapLibreMap$OnInfoWindowLongClickListener getOnInfoWindowLongClickListener();
public void setOnInfoWindowCloseListener(org.maplibre.android.maps.MapLibreMap$OnInfoWindowCloseListener);
public org.maplibre.android.maps.MapLibreMap$OnInfoWindowCloseListener getOnInfoWindowCloseListener();
public void snapshot(org.maplibre.android.maps.MapLibreMap$SnapshotReadyCallback);
public java.util.List<org.maplibre.geojson.Feature> queryRenderedFeatures(android.graphics.PointF, java.lang.String...);
public java.util.List<org.maplibre.geojson.Feature> queryRenderedFeatures(android.graphics.PointF, org.maplibre.android.style.expressions.Expression, java.lang.String...);
public java.util.List<org.maplibre.geojson.Feature> queryRenderedFeatures(android.graphics.RectF, java.lang.String...);
public java.util.List<org.maplibre.geojson.Feature> queryRenderedFeatures(android.graphics.RectF, org.maplibre.android.style.expressions.Expression, java.lang.String...);
public org.maplibre.android.location.LocationComponent getLocationComponent();
~~~

## org.maplibre.android.maps.MapLibreMap$CancelableCallback

~~~java
public abstract void onCancel();
public abstract void onFinish();
~~~

## org.maplibre.android.maps.MapLibreMap$InfoWindowAdapter

~~~java
public abstract android.view.View getInfoWindow(org.maplibre.android.annotations.Marker);
~~~

## org.maplibre.android.maps.MapLibreMap$OnCameraIdleListener

~~~java
public abstract void onCameraIdle();
~~~

## org.maplibre.android.maps.MapLibreMap$OnCameraMoveCanceledListener

~~~java
public abstract void onCameraMoveCanceled();
~~~

## org.maplibre.android.maps.MapLibreMap$OnCameraMoveListener

~~~java
public abstract void onCameraMove();
~~~

## org.maplibre.android.maps.MapLibreMap$OnCameraMoveStartedListener

~~~java
public abstract void onCameraMoveStarted(int);
~~~

## org.maplibre.android.maps.MapLibreMap$OnCompassAnimationListener

~~~java
public abstract void onCompassAnimation();
public abstract void onCompassAnimationFinished();
~~~

## org.maplibre.android.maps.MapLibreMap$OnDeveloperAnimationListener

~~~java
public abstract void onDeveloperAnimationStarted();
~~~

## org.maplibre.android.maps.MapLibreMap$OnFlingListener

~~~java
public abstract void onFling();
~~~

## org.maplibre.android.maps.MapLibreMap$OnFpsChangedListener

~~~java
public abstract void onFpsChanged(double);
~~~

## org.maplibre.android.maps.MapLibreMap$OnInfoWindowClickListener

~~~java
public abstract boolean onInfoWindowClick(org.maplibre.android.annotations.Marker);
~~~

## org.maplibre.android.maps.MapLibreMap$OnInfoWindowCloseListener

~~~java
public abstract void onInfoWindowClose(org.maplibre.android.annotations.Marker);
~~~

## org.maplibre.android.maps.MapLibreMap$OnInfoWindowLongClickListener

~~~java
public abstract void onInfoWindowLongClick(org.maplibre.android.annotations.Marker);
~~~

## org.maplibre.android.maps.MapLibreMap$OnMapClickListener

~~~java
public abstract boolean onMapClick(org.maplibre.android.geometry.LatLng);
~~~

## org.maplibre.android.maps.MapLibreMap$OnMapLongClickListener

~~~java
public abstract boolean onMapLongClick(org.maplibre.android.geometry.LatLng);
~~~

## org.maplibre.android.maps.MapLibreMap$OnMarkerClickListener

~~~java
public abstract boolean onMarkerClick(org.maplibre.android.annotations.Marker);
~~~

## org.maplibre.android.maps.MapLibreMap$OnMoveListener

~~~java
public abstract void onMoveBegin(org.maplibre.android.gestures.MoveGestureDetector);
public abstract void onMove(org.maplibre.android.gestures.MoveGestureDetector);
public abstract void onMoveEnd(org.maplibre.android.gestures.MoveGestureDetector);
~~~

## org.maplibre.android.maps.MapLibreMap$OnPolygonClickListener

~~~java
public abstract void onPolygonClick(org.maplibre.android.annotations.Polygon);
~~~

## org.maplibre.android.maps.MapLibreMap$OnPolylineClickListener

~~~java
public abstract void onPolylineClick(org.maplibre.android.annotations.Polyline);
~~~

## org.maplibre.android.maps.MapLibreMap$OnRotateListener

~~~java
public abstract void onRotateBegin(org.maplibre.android.gestures.RotateGestureDetector);
public abstract void onRotate(org.maplibre.android.gestures.RotateGestureDetector);
public abstract void onRotateEnd(org.maplibre.android.gestures.RotateGestureDetector);
~~~

## org.maplibre.android.maps.MapLibreMap$OnScaleListener

~~~java
public abstract void onScaleBegin(org.maplibre.android.gestures.StandardScaleGestureDetector);
public abstract void onScale(org.maplibre.android.gestures.StandardScaleGestureDetector);
public abstract void onScaleEnd(org.maplibre.android.gestures.StandardScaleGestureDetector);
~~~

## org.maplibre.android.maps.MapLibreMap$OnShoveListener

~~~java
public abstract void onShoveBegin(org.maplibre.android.gestures.ShoveGestureDetector);
public abstract void onShove(org.maplibre.android.gestures.ShoveGestureDetector);
public abstract void onShoveEnd(org.maplibre.android.gestures.ShoveGestureDetector);
~~~

## org.maplibre.android.maps.MapLibreMap$SnapshotReadyCallback

~~~java
public abstract void onSnapshotReady(android.graphics.Bitmap);
~~~

## org.maplibre.android.maps.MapLibreMapOptions

~~~java
public org.maplibre.android.maps.MapLibreMapOptions();
public static org.maplibre.android.maps.MapLibreMapOptions createFromAttributes(android.content.Context);
public static org.maplibre.android.maps.MapLibreMapOptions createFromAttributes(android.content.Context, android.util.AttributeSet);
public org.maplibre.android.maps.MapLibreMapOptions apiBaseUrl(java.lang.String);
public org.maplibre.android.maps.MapLibreMapOptions apiBaseUri(java.lang.String);
public org.maplibre.android.maps.MapLibreMapOptions camera(org.maplibre.android.camera.CameraPosition);
public org.maplibre.android.maps.MapLibreMapOptions debugActive(boolean);
public org.maplibre.android.maps.MapLibreMapOptions minZoomPreference(double);
public org.maplibre.android.maps.MapLibreMapOptions maxZoomPreference(double);
public org.maplibre.android.maps.MapLibreMapOptions minPitchPreference(double);
public org.maplibre.android.maps.MapLibreMapOptions maxPitchPreference(double);
public org.maplibre.android.maps.MapLibreMapOptions compassEnabled(boolean);
public org.maplibre.android.maps.MapLibreMapOptions compassGravity(int);
public org.maplibre.android.maps.MapLibreMapOptions compassMargins(int[]);
public org.maplibre.android.maps.MapLibreMapOptions compassFadesWhenFacingNorth(boolean);
public org.maplibre.android.maps.MapLibreMapOptions compassImage(android.graphics.drawable.Drawable);
public org.maplibre.android.maps.MapLibreMapOptions logoEnabled(boolean);
public org.maplibre.android.maps.MapLibreMapOptions logoGravity(int);
public org.maplibre.android.maps.MapLibreMapOptions logoMargins(int[]);
public org.maplibre.android.maps.MapLibreMapOptions attributionEnabled(boolean);
public org.maplibre.android.maps.MapLibreMapOptions attributionGravity(int);
public org.maplibre.android.maps.MapLibreMapOptions attributionMargins(int[]);
public org.maplibre.android.maps.MapLibreMapOptions attributionTintColor(int);
public org.maplibre.android.maps.MapLibreMapOptions rotateGesturesEnabled(boolean);
public org.maplibre.android.maps.MapLibreMapOptions scrollGesturesEnabled(boolean);
public org.maplibre.android.maps.MapLibreMapOptions horizontalScrollGesturesEnabled(boolean);
public org.maplibre.android.maps.MapLibreMapOptions tiltGesturesEnabled(boolean);
public org.maplibre.android.maps.MapLibreMapOptions zoomGesturesEnabled(boolean);
public org.maplibre.android.maps.MapLibreMapOptions doubleTapGesturesEnabled(boolean);
public org.maplibre.android.maps.MapLibreMapOptions quickZoomGesturesEnabled(boolean);
public org.maplibre.android.maps.MapLibreMapOptions textureMode(boolean);
public org.maplibre.android.maps.MapLibreMapOptions translucentTextureSurface(boolean);
public org.maplibre.android.maps.MapLibreMapOptions foregroundLoadColor(int);
public org.maplibre.android.maps.MapLibreMapOptions setPrefetchesTiles(boolean);
public org.maplibre.android.maps.MapLibreMapOptions setPrefetchZoomDelta(int);
public org.maplibre.android.maps.MapLibreMapOptions crossSourceCollisions(boolean);
public org.maplibre.android.maps.MapLibreMapOptions actionJournalEnabled(boolean);
public org.maplibre.android.maps.MapLibreMapOptions actionJournalPath(java.lang.String);
public org.maplibre.android.maps.MapLibreMapOptions actionJournalLogFileSize(long);
public org.maplibre.android.maps.MapLibreMapOptions actionJournalLogFileCount(long);
public org.maplibre.android.maps.MapLibreMapOptions actionJournalRenderingReportInterval(int);
public org.maplibre.android.maps.MapLibreMapOptions asyncRendererCleanup(boolean);
public org.maplibre.android.maps.MapLibreMapOptions fastPFOREnabled(boolean);
public org.maplibre.android.maps.MapLibreMapOptions localIdeographFontFamilyEnabled(boolean);
public org.maplibre.android.maps.MapLibreMapOptions localIdeographFontFamily(java.lang.String);
public org.maplibre.android.maps.MapLibreMapOptions localIdeographFontFamily(java.lang.String...);
public org.maplibre.android.maps.MapLibreMapOptions pixelRatio(float);
public boolean getPrefetchesTiles();
public int getPrefetchZoomDelta();
public boolean getCrossSourceCollisions();
public boolean getActionJournalEnabled();
public java.lang.String getActionJournalPath();
public long getActionJournalLogFileSize();
public long getActionJournalLogFileCount();
public int getActionJournalRenderingReportInterval();
public boolean getAsyncRendererCleanup();
public boolean getFastPFOREnabled();
public void renderSurfaceOnTop(boolean);
public boolean getRenderSurfaceOnTop();
public java.lang.String getApiBaseUrl();
public java.lang.String getApiBaseUri();
public org.maplibre.android.camera.CameraPosition getCamera();
public double getMinZoomPreference();
public double getMaxZoomPreference();
public double getMinPitchPreference();
public double getMaxPitchPreference();
public boolean getCompassEnabled();
public int getCompassGravity();
public int[] getCompassMargins();
public boolean getCompassFadeFacingNorth();
public android.graphics.drawable.Drawable getCompassImage();
public boolean getLogoEnabled();
public int getLogoGravity();
public int[] getLogoMargins();
public boolean getRotateGesturesEnabled();
public boolean getScrollGesturesEnabled();
public boolean getHorizontalScrollGesturesEnabled();
public boolean getTiltGesturesEnabled();
public boolean getZoomGesturesEnabled();
public boolean getDoubleTapGesturesEnabled();
public boolean getQuickZoomGesturesEnabled();
public boolean getAttributionEnabled();
public int getAttributionGravity();
public int[] getAttributionMargins();
public int getAttributionTintColor();
public boolean getDebugActive();
public boolean getTextureMode();
public boolean getTranslucentTextureSurface();
public int getForegroundLoadColor();
public java.lang.String getLocalIdeographFontFamily();
public boolean isLocalIdeographFontFamilyEnabled();
public float getPixelRatio();
public int describeContents();
public void writeToParcel(android.os.Parcel, int);
public boolean equals(java.lang.Object);
public int hashCode();
~~~

## org.maplibre.android.maps.MapView

~~~java
public org.maplibre.android.maps.MapView(android.content.Context);
public org.maplibre.android.maps.MapView(android.content.Context, android.util.AttributeSet);
public org.maplibre.android.maps.MapView(android.content.Context, android.util.AttributeSet, int);
public org.maplibre.android.maps.MapView(android.content.Context, org.maplibre.android.maps.MapLibreMapOptions);
public void onCreate(android.os.Bundle);
public void onSaveInstanceState(android.os.Bundle);
public void onStart();
public void onResume();
public void onPause();
public void onStop();
public void onDestroy();
public void queueEvent(java.lang.Runnable);
public void setMaximumFps(int);
public void setRenderingRefreshMode(org.maplibre.android.maps.renderer.MapRenderer$RenderingRefreshMode);
public org.maplibre.android.maps.renderer.MapRenderer$RenderingRefreshMode getRenderingRefreshMode();
public boolean isDestroyed();
public android.view.View getRenderView();
public boolean onTouchEvent(android.view.MotionEvent);
public boolean onKeyDown(int, android.view.KeyEvent);
public boolean onKeyLongPress(int, android.view.KeyEvent);
public boolean onKeyUp(int, android.view.KeyEvent);
public boolean onTrackballEvent(android.view.MotionEvent);
public boolean onGenericMotionEvent(android.view.MotionEvent);
public void onLowMemory();
public float getPixelRatio();
public android.graphics.Bitmap getViewContent();
public void addOnCameraWillChangeListener(org.maplibre.android.maps.MapView$OnCameraWillChangeListener);
public void removeOnCameraWillChangeListener(org.maplibre.android.maps.MapView$OnCameraWillChangeListener);
public void addOnCameraIsChangingListener(org.maplibre.android.maps.MapView$OnCameraIsChangingListener);
public void removeOnCameraIsChangingListener(org.maplibre.android.maps.MapView$OnCameraIsChangingListener);
public void addOnCameraDidChangeListener(org.maplibre.android.maps.MapView$OnCameraDidChangeListener);
public void removeOnCameraDidChangeListener(org.maplibre.android.maps.MapView$OnCameraDidChangeListener);
public void addOnWillStartLoadingMapListener(org.maplibre.android.maps.MapView$OnWillStartLoadingMapListener);
public void removeOnWillStartLoadingMapListener(org.maplibre.android.maps.MapView$OnWillStartLoadingMapListener);
public void addOnDidFinishLoadingMapListener(org.maplibre.android.maps.MapView$OnDidFinishLoadingMapListener);
public void removeOnDidFinishLoadingMapListener(org.maplibre.android.maps.MapView$OnDidFinishLoadingMapListener);
public void addOnDidFailLoadingMapListener(org.maplibre.android.maps.MapView$OnDidFailLoadingMapListener);
public void removeOnDidFailLoadingMapListener(org.maplibre.android.maps.MapView$OnDidFailLoadingMapListener);
public void addOnWillStartRenderingFrameListener(org.maplibre.android.maps.MapView$OnWillStartRenderingFrameListener);
public void removeOnWillStartRenderingFrameListener(org.maplibre.android.maps.MapView$OnWillStartRenderingFrameListener);
public void addOnDidFinishRenderingFrameListener(org.maplibre.android.maps.MapView$OnDidFinishRenderingFrameListener);
public void removeOnDidFinishRenderingFrameListener(org.maplibre.android.maps.MapView$OnDidFinishRenderingFrameListener);
public void addOnDidFinishRenderingFrameListener(org.maplibre.android.maps.MapView$OnDidFinishRenderingFrameWithStatsListener);
public void removeOnDidFinishRenderingFrameListener(org.maplibre.android.maps.MapView$OnDidFinishRenderingFrameWithStatsListener);
public void addOnWillStartRenderingMapListener(org.maplibre.android.maps.MapView$OnWillStartRenderingMapListener);
public void removeOnWillStartRenderingMapListener(org.maplibre.android.maps.MapView$OnWillStartRenderingMapListener);
public void addOnDidFinishRenderingMapListener(org.maplibre.android.maps.MapView$OnDidFinishRenderingMapListener);
public void removeOnDidFinishRenderingMapListener(org.maplibre.android.maps.MapView$OnDidFinishRenderingMapListener);
public void addOnDidBecomeIdleListener(org.maplibre.android.maps.MapView$OnDidBecomeIdleListener);
public void removeOnDidBecomeIdleListener(org.maplibre.android.maps.MapView$OnDidBecomeIdleListener);
public void addOnDidFinishLoadingStyleListener(org.maplibre.android.maps.MapView$OnDidFinishLoadingStyleListener);
public void removeOnDidFinishLoadingStyleListener(org.maplibre.android.maps.MapView$OnDidFinishLoadingStyleListener);
public void addOnSourceChangedListener(org.maplibre.android.maps.MapView$OnSourceChangedListener);
public void removeOnSourceChangedListener(org.maplibre.android.maps.MapView$OnSourceChangedListener);
public void addOnStyleImageMissingListener(org.maplibre.android.maps.MapView$OnStyleImageMissingListener);
public void removeOnStyleImageMissingListener(org.maplibre.android.maps.MapView$OnStyleImageMissingListener);
public void addOnCanRemoveUnusedStyleImageListener(org.maplibre.android.maps.MapView$OnCanRemoveUnusedStyleImageListener);
public void removeOnCanRemoveUnusedStyleImageListener(org.maplibre.android.maps.MapView$OnCanRemoveUnusedStyleImageListener);
public void addOnPreCompileShaderListener(org.maplibre.android.maps.MapView$OnPreCompileShaderListener);
public void removeOnPreCompileShaderListener(org.maplibre.android.maps.MapView$OnPreCompileShaderListener);
public void addOnPostCompileShaderListener(org.maplibre.android.maps.MapView$OnPostCompileShaderListener);
public void removeOnPostCompileShaderListener(org.maplibre.android.maps.MapView$OnPostCompileShaderListener);
public void addOnShaderCompileFailedListener(org.maplibre.android.maps.MapView$OnShaderCompileFailedListener);
public void removeOnShaderCompileFailedListener(org.maplibre.android.maps.MapView$OnShaderCompileFailedListener);
public void addOnGlyphsLoadedListener(org.maplibre.android.maps.MapView$OnGlyphsLoadedListener);
public void removeOnGlyphsLoadedListener(org.maplibre.android.maps.MapView$OnGlyphsLoadedListener);
public void addOnGlyphsErrorListener(org.maplibre.android.maps.MapView$OnGlyphsErrorListener);
public void removeOnGlyphsErrorListener(org.maplibre.android.maps.MapView$OnGlyphsErrorListener);
public void addOnGlyphsRequestedListener(org.maplibre.android.maps.MapView$OnGlyphsRequestedListener);
public void removeOnGlyphsRequestedListener(org.maplibre.android.maps.MapView$OnGlyphsRequestedListener);
public void addOnTileActionListener(org.maplibre.android.maps.MapView$OnTileActionListener);
public void removeOnTileActionListener(org.maplibre.android.maps.MapView$OnTileActionListener);
public void addOnSpriteLoadedListener(org.maplibre.android.maps.MapView$OnSpriteLoadedListener);
public void removeOnSpriteLoadedListener(org.maplibre.android.maps.MapView$OnSpriteLoadedListener);
public void addOnSpriteErrorListener(org.maplibre.android.maps.MapView$OnSpriteErrorListener);
public void removeOnSpriteErrorListener(org.maplibre.android.maps.MapView$OnSpriteErrorListener);
public void addOnSpriteRequestedListener(org.maplibre.android.maps.MapView$OnSpriteRequestedListener);
public void removeOnSpriteRequestedListener(org.maplibre.android.maps.MapView$OnSpriteRequestedListener);
public void addOnRenderErrorListener(org.maplibre.android.maps.MapView$OnRenderErrorListener);
public void removeOnRenderErrorListener(org.maplibre.android.maps.MapView$OnRenderErrorListener);
public void addOnSymbolErrorListener(org.maplibre.android.maps.MapView$OnSymbolErrorListener);
public void removeOnSymbolErrorListener(org.maplibre.android.maps.MapView$OnSymbolErrorListener);
public void getMapAsync(org.maplibre.android.maps.OnMapReadyCallback);
public static void setMapStrictModeEnabled(boolean);
~~~

## org.maplibre.android.maps.MapView$OnCameraDidChangeListener

~~~java
public abstract void onCameraDidChange(boolean);
~~~

## org.maplibre.android.maps.MapView$OnCameraIsChangingListener

~~~java
public abstract void onCameraIsChanging();
~~~

## org.maplibre.android.maps.MapView$OnCameraWillChangeListener

~~~java
public abstract void onCameraWillChange(boolean);
~~~

## org.maplibre.android.maps.MapView$OnCanRemoveUnusedStyleImageListener

~~~java
public abstract boolean onCanRemoveUnusedStyleImage(java.lang.String);
~~~

## org.maplibre.android.maps.MapView$OnDidBecomeIdleListener

~~~java
public abstract void onDidBecomeIdle();
~~~

## org.maplibre.android.maps.MapView$OnDidFailLoadingMapListener

~~~java
public abstract void onDidFailLoadingMap(java.lang.String);
~~~

## org.maplibre.android.maps.MapView$OnDidFinishLoadingMapListener

~~~java
public abstract void onDidFinishLoadingMap();
~~~

## org.maplibre.android.maps.MapView$OnDidFinishLoadingStyleListener

~~~java
public abstract void onDidFinishLoadingStyle();
~~~

## org.maplibre.android.maps.MapView$OnDidFinishRenderingFrameListener

~~~java
public abstract void onDidFinishRenderingFrame(boolean, double, double);
~~~

## org.maplibre.android.maps.MapView$OnDidFinishRenderingFrameWithStatsListener

~~~java
public abstract void onDidFinishRenderingFrame(boolean, org.maplibre.android.maps.RenderingStats);
~~~

## org.maplibre.android.maps.MapView$OnDidFinishRenderingMapListener

~~~java
public abstract void onDidFinishRenderingMap(boolean);
~~~

## org.maplibre.android.maps.MapView$OnGlyphsErrorListener

~~~java
public abstract void onGlyphsError(java.lang.String[], int, int);
~~~

## org.maplibre.android.maps.MapView$OnGlyphsLoadedListener

~~~java
public abstract void onGlyphsLoaded(java.lang.String[], int, int);
~~~

## org.maplibre.android.maps.MapView$OnGlyphsRequestedListener

~~~java
public abstract void onGlyphsRequested(java.lang.String[], int, int);
~~~

## org.maplibre.android.maps.MapView$OnPostCompileShaderListener

~~~java
public abstract void onPostCompileShader(int, int, java.lang.String);
~~~

## org.maplibre.android.maps.MapView$OnPreCompileShaderListener

~~~java
public abstract void onPreCompileShader(int, int, java.lang.String);
~~~

## org.maplibre.android.maps.MapView$OnRenderErrorListener

~~~java
public abstract void onRenderError();
~~~

## org.maplibre.android.maps.MapView$OnShaderCompileFailedListener

~~~java
public abstract void onShaderCompileFailed(int, int, java.lang.String);
~~~

## org.maplibre.android.maps.MapView$OnSourceChangedListener

~~~java
public abstract void onSourceChangedListener(java.lang.String);
~~~

## org.maplibre.android.maps.MapView$OnSpriteErrorListener

~~~java
public abstract void onSpriteError(java.lang.String, java.lang.String);
~~~

## org.maplibre.android.maps.MapView$OnSpriteLoadedListener

~~~java
public abstract void onSpriteLoaded(java.lang.String, java.lang.String);
~~~

## org.maplibre.android.maps.MapView$OnSpriteRequestedListener

~~~java
public abstract void onSpriteRequested(java.lang.String, java.lang.String);
~~~

## org.maplibre.android.maps.MapView$OnStyleImageMissingListener

~~~java
public abstract void onStyleImageMissing(java.lang.String);
~~~

## org.maplibre.android.maps.MapView$OnSymbolErrorListener

~~~java
public abstract void onSymbolError(java.lang.String);
~~~

## org.maplibre.android.maps.MapView$OnTileActionListener

~~~java
public abstract void onTileAction(org.maplibre.android.tile.TileOperation, int, int, int, int, int, java.lang.String);
~~~

## org.maplibre.android.maps.MapView$OnWillStartLoadingMapListener

~~~java
public abstract void onWillStartLoadingMap();
~~~

## org.maplibre.android.maps.MapView$OnWillStartRenderingFrameListener

~~~java
public abstract void onWillStartRenderingFrame();
~~~

## org.maplibre.android.maps.MapView$OnWillStartRenderingMapListener

~~~java
public abstract void onWillStartRenderingMap();
~~~

## org.maplibre.android.maps.NativeMapOptions

~~~java
public org.maplibre.android.maps.NativeMapOptions(org.maplibre.android.maps.MapLibreMapOptions);
public org.maplibre.android.maps.NativeMapOptions(float, boolean);
public float pixelRatio();
public boolean crossSourceCollisions();
public boolean actionJournalEnabled();
public java.lang.String actionJournalPath();
public long actionJournalLogFileSize();
public long actionJournalLogFileCount();
public int actionJournalRenderingReportInterval();
public boolean asyncRendererCleanup();
public boolean fastPFOREnabled();
~~~

## org.maplibre.android.maps.NativeMapView$ViewCallback

~~~java
public abstract android.graphics.Bitmap getViewContent();
~~~

## org.maplibre.android.maps.OnMapReadyCallback

~~~java
public abstract void onMapReady(org.maplibre.android.maps.MapLibreMap);
~~~

## org.maplibre.android.maps.Projection

~~~java
public void invalidateContentPadding();
public org.maplibre.android.geometry.ProjectedMeters getProjectedMetersForLatLng(org.maplibre.android.geometry.LatLng);
public org.maplibre.android.geometry.LatLng getLatLngForProjectedMeters(org.maplibre.android.geometry.ProjectedMeters);
public double getMetersPerPixelAtLatitude(double);
public org.maplibre.android.geometry.LatLng fromScreenLocation(android.graphics.PointF);
public void fromScreenLocations(double[], double[]);
public org.maplibre.android.geometry.VisibleRegion getVisibleRegion();
public org.maplibre.android.geometry.VisibleRegion getVisibleRegion(boolean);
public void getVisibleCoordinateBounds(double[]);
public android.graphics.PointF toScreenLocation(org.maplibre.android.geometry.LatLng);
public void toScreenLocations(double[], double[]);
public double calculateZoom(float);
~~~

## org.maplibre.android.maps.RenderingStats

~~~java
public org.maplibre.android.maps.RenderingStats();
~~~

## org.maplibre.android.maps.Style

~~~java
public java.lang.String getUrl();
public java.lang.String getUri();
public java.lang.String getJson();
public java.util.List<org.maplibre.android.style.sources.Source> getSources();
public void addSource(org.maplibre.android.style.sources.Source);
public org.maplibre.android.style.sources.Source getSource(java.lang.String);
public <T extends org.maplibre.android.style.sources.Source> T getSourceAs(java.lang.String);
public boolean removeSource(java.lang.String);
public boolean removeSource(org.maplibre.android.style.sources.Source);
public void addLayer(org.maplibre.android.style.layers.Layer);
public void addLayerBelow(org.maplibre.android.style.layers.Layer, java.lang.String);
public void addLayerAbove(org.maplibre.android.style.layers.Layer, java.lang.String);
public void addLayerAt(org.maplibre.android.style.layers.Layer, int);
public org.maplibre.android.style.layers.Layer getLayer(java.lang.String);
public <T extends org.maplibre.android.style.layers.Layer> T getLayerAs(java.lang.String);
public java.util.List<org.maplibre.android.style.layers.Layer> getLayers();
public boolean removeLayer(java.lang.String);
public boolean removeLayer(org.maplibre.android.style.layers.Layer);
public boolean removeLayerAt(int);
public void addImage(java.lang.String, android.graphics.Bitmap);
public void addImage(java.lang.String, android.graphics.Bitmap, java.util.List<org.maplibre.android.maps.ImageStretches>, java.util.List<org.maplibre.android.maps.ImageStretches>, org.maplibre.android.maps.ImageContent);
public void addImage(java.lang.String, android.graphics.drawable.Drawable);
public void addImage(java.lang.String, android.graphics.drawable.Drawable, java.util.List<org.maplibre.android.maps.ImageStretches>, java.util.List<org.maplibre.android.maps.ImageStretches>, org.maplibre.android.maps.ImageContent);
public void addImage(java.lang.String, android.graphics.Bitmap, boolean);
public void addImage(java.lang.String, android.graphics.Bitmap, boolean, java.util.List<org.maplibre.android.maps.ImageStretches>, java.util.List<org.maplibre.android.maps.ImageStretches>, org.maplibre.android.maps.ImageContent);
public void addImageAsync(java.lang.String, android.graphics.Bitmap);
public void addImageAsync(java.lang.String, android.graphics.Bitmap, java.util.List<org.maplibre.android.maps.ImageStretches>, java.util.List<org.maplibre.android.maps.ImageStretches>, org.maplibre.android.maps.ImageContent);
public void addImageAsync(java.lang.String, android.graphics.drawable.Drawable);
public void addImageAsync(java.lang.String, android.graphics.drawable.Drawable, java.util.List<org.maplibre.android.maps.ImageStretches>, java.util.List<org.maplibre.android.maps.ImageStretches>, org.maplibre.android.maps.ImageContent);
public void addImageAsync(java.lang.String, android.graphics.Bitmap, boolean);
public void addImageAsync(java.lang.String, android.graphics.Bitmap, boolean, java.util.List<org.maplibre.android.maps.ImageStretches>, java.util.List<org.maplibre.android.maps.ImageStretches>, org.maplibre.android.maps.ImageContent);
public void addImages(java.util.HashMap<java.lang.String, android.graphics.Bitmap>);
public void addImages(java.util.HashMap<java.lang.String, android.graphics.Bitmap>, java.util.List<org.maplibre.android.maps.ImageStretches>, java.util.List<org.maplibre.android.maps.ImageStretches>, org.maplibre.android.maps.ImageContent);
public void addImages(java.util.HashMap<java.lang.String, android.graphics.Bitmap>, boolean);
public void addImages(java.util.HashMap<java.lang.String, android.graphics.Bitmap>, boolean, java.util.List<org.maplibre.android.maps.ImageStretches>, java.util.List<org.maplibre.android.maps.ImageStretches>, org.maplibre.android.maps.ImageContent);
public void addImagesAsync(java.util.HashMap<java.lang.String, android.graphics.Bitmap>);
public void addImagesAsync(java.util.HashMap<java.lang.String, android.graphics.Bitmap>, java.util.List<org.maplibre.android.maps.ImageStretches>, java.util.List<org.maplibre.android.maps.ImageStretches>, org.maplibre.android.maps.ImageContent);
public void addImagesAsync(java.util.HashMap<java.lang.String, android.graphics.Bitmap>, boolean);
public void addImagesAsync(java.util.HashMap<java.lang.String, android.graphics.Bitmap>, boolean, java.util.List<org.maplibre.android.maps.ImageStretches>, java.util.List<org.maplibre.android.maps.ImageStretches>, org.maplibre.android.maps.ImageContent);
public void removeImage(java.lang.String);
public android.graphics.Bitmap getImage(java.lang.String);
public void setTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.TransitionOptions getTransition();
public org.maplibre.android.style.light.Light getLight();
public boolean isFullyLoaded();
public static org.maplibre.android.maps.Image toImage(org.maplibre.android.maps.Style$Builder$ImageWrapper);
public static org.maplibre.android.util.DefaultStyle[] getPredefinedStyles();
public static java.lang.String getPredefinedStyle(java.lang.String);
~~~

## org.maplibre.android.maps.Style$Builder

~~~java
public org.maplibre.android.maps.Style$Builder();
public org.maplibre.android.maps.Style$Builder fromUrl(java.lang.String);
public org.maplibre.android.maps.Style$Builder fromUri(java.lang.String);
public org.maplibre.android.maps.Style$Builder fromJson(java.lang.String);
public org.maplibre.android.maps.Style$Builder withSource(org.maplibre.android.style.sources.Source);
public org.maplibre.android.maps.Style$Builder withSources(org.maplibre.android.style.sources.Source...);
public org.maplibre.android.maps.Style$Builder withLayer(org.maplibre.android.style.layers.Layer);
public org.maplibre.android.maps.Style$Builder withLayers(org.maplibre.android.style.layers.Layer...);
public org.maplibre.android.maps.Style$Builder withLayerAt(org.maplibre.android.style.layers.Layer, int);
public org.maplibre.android.maps.Style$Builder withLayerAbove(org.maplibre.android.style.layers.Layer, java.lang.String);
public org.maplibre.android.maps.Style$Builder withLayerBelow(org.maplibre.android.style.layers.Layer, java.lang.String);
public org.maplibre.android.maps.Style$Builder withTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.maps.Style$Builder withImage(java.lang.String, android.graphics.drawable.Drawable);
public org.maplibre.android.maps.Style$Builder withImage(java.lang.String, android.graphics.drawable.Drawable, java.util.List<org.maplibre.android.maps.ImageStretches>, java.util.List<org.maplibre.android.maps.ImageStretches>, org.maplibre.android.maps.ImageContent);
public org.maplibre.android.maps.Style$Builder withDrawableImages(android.util.Pair<java.lang.String, android.graphics.drawable.Drawable>...);
public org.maplibre.android.maps.Style$Builder withImage(java.lang.String, android.graphics.Bitmap);
public org.maplibre.android.maps.Style$Builder withImage(java.lang.String, android.graphics.Bitmap, java.util.List<org.maplibre.android.maps.ImageStretches>, java.util.List<org.maplibre.android.maps.ImageStretches>, org.maplibre.android.maps.ImageContent);
public org.maplibre.android.maps.Style$Builder withBitmapImages(android.util.Pair<java.lang.String, android.graphics.Bitmap>...);
public org.maplibre.android.maps.Style$Builder withImage(java.lang.String, android.graphics.drawable.Drawable, boolean);
public org.maplibre.android.maps.Style$Builder withImage(java.lang.String, android.graphics.drawable.Drawable, boolean, java.util.List<org.maplibre.android.maps.ImageStretches>, java.util.List<org.maplibre.android.maps.ImageStretches>, org.maplibre.android.maps.ImageContent);
public org.maplibre.android.maps.Style$Builder withDrawableImages(boolean, android.util.Pair<java.lang.String, android.graphics.drawable.Drawable>...);
public org.maplibre.android.maps.Style$Builder withImage(java.lang.String, android.graphics.Bitmap, boolean);
public org.maplibre.android.maps.Style$Builder withImage(java.lang.String, android.graphics.Bitmap, boolean, java.util.List<org.maplibre.android.maps.ImageStretches>, java.util.List<org.maplibre.android.maps.ImageStretches>, org.maplibre.android.maps.ImageContent);
public org.maplibre.android.maps.Style$Builder withBitmapImages(boolean, android.util.Pair<java.lang.String, android.graphics.Bitmap>...);
public java.lang.String getUri();
public java.lang.String getJson();
public java.util.List<org.maplibre.android.style.sources.Source> getSources();
public java.util.List<org.maplibre.android.maps.Style$Builder$LayerWrapper> getLayers();
public java.util.List<org.maplibre.android.maps.Style$Builder$ImageWrapper> getImages();
~~~

## org.maplibre.android.maps.Style$Builder$ImageWrapper

~~~java
public org.maplibre.android.maps.Style$Builder$ImageWrapper(java.lang.String, android.graphics.Bitmap, boolean);
public org.maplibre.android.maps.Style$Builder$ImageWrapper(java.lang.String, android.graphics.Bitmap, boolean, java.util.List<org.maplibre.android.maps.ImageStretches>, java.util.List<org.maplibre.android.maps.ImageStretches>, org.maplibre.android.maps.ImageContent);
public android.graphics.Bitmap getBitmap();
public java.lang.String getId();
public boolean isSdf();
public java.util.List<org.maplibre.android.maps.ImageStretches> getStretchX();
public java.util.List<org.maplibre.android.maps.ImageStretches> getStretchY();
public org.maplibre.android.maps.ImageContent getContent();
public static org.maplibre.android.maps.Style$Builder$ImageWrapper[] convertToImageArray(java.util.HashMap<java.lang.String, android.graphics.Bitmap>, boolean);
public static org.maplibre.android.maps.Style$Builder$ImageWrapper[] convertToImageArray(java.util.HashMap<java.lang.String, android.graphics.Bitmap>, boolean, java.util.List<org.maplibre.android.maps.ImageStretches>, java.util.List<org.maplibre.android.maps.ImageStretches>, org.maplibre.android.maps.ImageContent);
~~~

## org.maplibre.android.maps.Style$Builder$LayerAboveWrapper

~~~java
public java.lang.String getAboveLayer();
~~~

## org.maplibre.android.maps.Style$Builder$LayerAtWrapper

~~~java
public int getIndex();
~~~

## org.maplibre.android.maps.Style$Builder$LayerBelowWrapper

~~~java
public java.lang.String getBelowLayer();
~~~

## org.maplibre.android.maps.Style$Builder$LayerWrapper

~~~java
public org.maplibre.android.style.layers.Layer getLayer();
~~~

## org.maplibre.android.maps.Style$OnStyleLoaded

~~~java
public abstract void onStyleLoaded(org.maplibre.android.maps.Style);
~~~

## org.maplibre.android.maps.SupportMapFragment

~~~java
public org.maplibre.android.maps.SupportMapFragment();
public static org.maplibre.android.maps.SupportMapFragment newInstance();
public static org.maplibre.android.maps.SupportMapFragment newInstance(org.maplibre.android.maps.MapLibreMapOptions);
public void onAttach(android.content.Context);
public void onInflate(android.content.Context, android.util.AttributeSet, android.os.Bundle);
public android.view.View onCreateView(android.view.LayoutInflater, android.view.ViewGroup, android.os.Bundle);
public void onViewCreated(android.view.View, android.os.Bundle);
public void onMapReady(org.maplibre.android.maps.MapLibreMap);
public void onStart();
public void onResume();
public void onPause();
public void onSaveInstanceState(android.os.Bundle);
public void onStop();
public void onLowMemory();
public void onDestroyView();
public void onDestroy();
public void getMapAsync(org.maplibre.android.maps.OnMapReadyCallback);
~~~

## org.maplibre.android.maps.Transform

~~~java
public org.maplibre.android.camera.CameraPosition getCameraPosition();
public void onCameraDidChange(boolean);
public void moveCamera(org.maplibre.android.maps.MapLibreMap, org.maplibre.android.camera.CameraUpdate, org.maplibre.android.maps.MapLibreMap$CancelableCallback);
public void animateCamera(org.maplibre.android.maps.MapLibreMap, org.maplibre.android.camera.CameraUpdate, int, org.maplibre.android.maps.MapLibreMap$CancelableCallback);
~~~

## org.maplibre.android.maps.UiSettings

~~~java
public long getFlingAnimationBaseTime();
public long getFlingThreshold();
public void setFlingAnimationBaseTime(long);
public void setFlingThreshold(long);
public void setCompassEnabled(boolean);
public boolean isCompassEnabled();
public void setCompassGravity(int);
public void setCompassFadeFacingNorth(boolean);
public void setCompassImage(android.graphics.drawable.Drawable);
public boolean isCompassFadeWhenFacingNorth();
public int getCompassGravity();
public void setCompassMargins(int, int, int, int);
public int getCompassMarginLeft();
public int getCompassMarginTop();
public int getCompassMarginRight();
public int getCompassMarginBottom();
public android.graphics.drawable.Drawable getCompassImage();
public void setLogoEnabled(boolean);
public boolean isLogoEnabled();
public void setLogoGravity(int);
public int getLogoGravity();
public void setLogoMargins(int, int, int, int);
public int getLogoMarginLeft();
public int getLogoMarginTop();
public int getLogoMarginRight();
public int getLogoMarginBottom();
public void setAttributionEnabled(boolean);
public boolean isAttributionEnabled();
public void setAttributionDialogManager(org.maplibre.android.maps.AttributionDialogManager);
public org.maplibre.android.maps.AttributionDialogManager getAttributionDialogManager();
public void setAttributionGravity(int);
public int getAttributionGravity();
public void setAttributionMargins(int, int, int, int);
public void setAttributionTintColor(int);
public int getAttributionMarginLeft();
public int getAttributionMarginTop();
public int getAttributionMarginRight();
public int getAttributionMarginBottom();
public void setRotateGesturesEnabled(boolean);
public boolean isRotateGesturesEnabled();
public void setTiltGesturesEnabled(boolean);
public boolean isTiltGesturesEnabled();
public void setZoomGesturesEnabled(boolean);
public boolean isZoomGesturesEnabled();
public void setDoubleTapGesturesEnabled(boolean);
public boolean isDoubleTapGesturesEnabled();
public boolean isQuickZoomGesturesEnabled();
public void setQuickZoomGesturesEnabled(boolean);
public float getZoomRate();
public void setZoomRate(float);
public boolean isDeselectMarkersOnTap();
public void setDeselectMarkersOnTap(boolean);
public void setScrollGesturesEnabled(boolean);
public boolean isScrollGesturesEnabled();
public void setHorizontalScrollGesturesEnabled(boolean);
public boolean isHorizontalScrollGesturesEnabled();
public boolean isScaleVelocityAnimationEnabled();
public void setScaleVelocityAnimationEnabled(boolean);
public boolean isRotateVelocityAnimationEnabled();
public void setRotateVelocityAnimationEnabled(boolean);
public boolean isFlingVelocityAnimationEnabled();
public void setFlingVelocityAnimationEnabled(boolean);
public void setAllVelocityAnimationsEnabled(boolean);
public boolean isIncreaseRotateThresholdWhenScaling();
public void setIncreaseRotateThresholdWhenScaling(boolean);
public boolean isDisableRotateWhenScaling();
public void setDisableRotateWhenScaling(boolean);
public boolean isIncreaseScaleThresholdWhenRotating();
public void setIncreaseScaleThresholdWhenRotating(boolean);
public void setAllGesturesEnabled(boolean);
public boolean areAllGesturesEnabled();
public void setFocalPoint(android.graphics.PointF);
public android.graphics.PointF getFocalPoint();
public float getHeight();
public float getWidth();
public void invalidate();
~~~

## org.maplibre.android.maps.renderer.MapRenderer

~~~java
public static org.maplibre.android.maps.renderer.MapRenderer create(org.maplibre.android.maps.MapLibreMapOptions, android.content.Context, java.lang.Runnable);
public org.maplibre.android.maps.renderer.MapRenderer(android.content.Context, java.lang.String);
public abstract android.view.View getView();
public void onStart();
public void onPause();
public void onResume();
public void onStop();
public void onDestroy();
public abstract void setRenderingRefreshMode(org.maplibre.android.maps.renderer.MapRenderer$RenderingRefreshMode);
public abstract org.maplibre.android.maps.renderer.MapRenderer$RenderingRefreshMode getRenderingRefreshMode();
public void setOnFpsChangedListener(org.maplibre.android.maps.MapLibreMap$OnFpsChangedListener);
public void setSwapBehaviorFlush(boolean);
public void setMaximumFps(int);
~~~

## org.maplibre.android.maps.renderer.MapRenderer$RenderingRefreshMode

~~~java
public static org.maplibre.android.maps.renderer.MapRenderer$RenderingRefreshMode[] values();
public static org.maplibre.android.maps.renderer.MapRenderer$RenderingRefreshMode valueOf(java.lang.String);
~~~

## org.maplibre.android.maps.renderer.MapRendererFactory

~~~java
public static org.maplibre.android.maps.renderer.textureview.TextureViewMapRenderer newTextureViewMapRenderer(android.content.Context, android.view.TextureView, java.lang.String, boolean, java.lang.Runnable);
public static org.maplibre.android.maps.renderer.surfaceview.SurfaceViewMapRenderer newSurfaceViewMapRenderer(android.content.Context, java.lang.String, boolean, java.lang.Runnable);
~~~

## org.maplibre.android.maps.renderer.MapRendererScheduler

~~~java
public abstract void requestRender();
public abstract void queueEvent(java.lang.Runnable);
public abstract void waitForEmpty();
~~~

## org.maplibre.android.maps.renderer.egl.EGLConfigChooser

~~~java
public org.maplibre.android.maps.renderer.egl.EGLConfigChooser();
public org.maplibre.android.maps.renderer.egl.EGLConfigChooser(boolean);
public javax.microedition.khronos.egl.EGLConfig chooseConfig(javax.microedition.khronos.egl.EGL10, javax.microedition.khronos.egl.EGLDisplay);
~~~

## org.maplibre.android.maps.renderer.egl.EGLContextFactory

~~~java
public org.maplibre.android.maps.renderer.egl.EGLContextFactory();
public javax.microedition.khronos.egl.EGLContext createContext(javax.microedition.khronos.egl.EGL10, javax.microedition.khronos.egl.EGLDisplay, javax.microedition.khronos.egl.EGLConfig);
public void destroyContext(javax.microedition.khronos.egl.EGL10, javax.microedition.khronos.egl.EGLDisplay, javax.microedition.khronos.egl.EGLContext);
~~~

## org.maplibre.android.maps.renderer.egl.EGLLogWrapper

~~~java
public org.maplibre.android.maps.renderer.egl.EGLLogWrapper(javax.microedition.khronos.egl.EGL, int, java.io.Writer);
public boolean eglChooseConfig(javax.microedition.khronos.egl.EGLDisplay, int[], javax.microedition.khronos.egl.EGLConfig[], int, int[]);
public boolean eglCopyBuffers(javax.microedition.khronos.egl.EGLDisplay, javax.microedition.khronos.egl.EGLSurface, java.lang.Object);
public javax.microedition.khronos.egl.EGLContext eglCreateContext(javax.microedition.khronos.egl.EGLDisplay, javax.microedition.khronos.egl.EGLConfig, javax.microedition.khronos.egl.EGLContext, int[]);
public javax.microedition.khronos.egl.EGLSurface eglCreatePbufferSurface(javax.microedition.khronos.egl.EGLDisplay, javax.microedition.khronos.egl.EGLConfig, int[]);
public javax.microedition.khronos.egl.EGLSurface eglCreatePixmapSurface(javax.microedition.khronos.egl.EGLDisplay, javax.microedition.khronos.egl.EGLConfig, java.lang.Object, int[]);
public javax.microedition.khronos.egl.EGLSurface eglCreateWindowSurface(javax.microedition.khronos.egl.EGLDisplay, javax.microedition.khronos.egl.EGLConfig, java.lang.Object, int[]);
public boolean eglDestroyContext(javax.microedition.khronos.egl.EGLDisplay, javax.microedition.khronos.egl.EGLContext);
public boolean eglDestroySurface(javax.microedition.khronos.egl.EGLDisplay, javax.microedition.khronos.egl.EGLSurface);
public boolean eglGetConfigAttrib(javax.microedition.khronos.egl.EGLDisplay, javax.microedition.khronos.egl.EGLConfig, int, int[]);
public boolean eglGetConfigs(javax.microedition.khronos.egl.EGLDisplay, javax.microedition.khronos.egl.EGLConfig[], int, int[]);
public javax.microedition.khronos.egl.EGLContext eglGetCurrentContext();
public javax.microedition.khronos.egl.EGLDisplay eglGetCurrentDisplay();
public javax.microedition.khronos.egl.EGLSurface eglGetCurrentSurface(int);
public javax.microedition.khronos.egl.EGLDisplay eglGetDisplay(java.lang.Object);
public int eglGetError();
public boolean eglInitialize(javax.microedition.khronos.egl.EGLDisplay, int[]);
public boolean eglMakeCurrent(javax.microedition.khronos.egl.EGLDisplay, javax.microedition.khronos.egl.EGLSurface, javax.microedition.khronos.egl.EGLSurface, javax.microedition.khronos.egl.EGLContext);
public boolean eglQueryContext(javax.microedition.khronos.egl.EGLDisplay, javax.microedition.khronos.egl.EGLContext, int, int[]);
public java.lang.String eglQueryString(javax.microedition.khronos.egl.EGLDisplay, int);
public boolean eglQuerySurface(javax.microedition.khronos.egl.EGLDisplay, javax.microedition.khronos.egl.EGLSurface, int, int[]);
public boolean eglSwapBuffers(javax.microedition.khronos.egl.EGLDisplay, javax.microedition.khronos.egl.EGLSurface);
public boolean eglTerminate(javax.microedition.khronos.egl.EGLDisplay);
public boolean eglWaitGL();
public boolean eglWaitNative(int, java.lang.Object);
public static java.lang.String getErrorString(int);
~~~

## org.maplibre.android.maps.renderer.egl.EGLWindowSurfaceFactory

~~~java
public org.maplibre.android.maps.renderer.egl.EGLWindowSurfaceFactory();
public javax.microedition.khronos.egl.EGLSurface createWindowSurface(javax.microedition.khronos.egl.EGL10, javax.microedition.khronos.egl.EGLDisplay, javax.microedition.khronos.egl.EGLConfig, java.lang.Object);
public void destroySurface(javax.microedition.khronos.egl.EGL10, javax.microedition.khronos.egl.EGLDisplay, javax.microedition.khronos.egl.EGLSurface);
~~~

## org.maplibre.android.maps.renderer.surfaceview.GLSurfaceViewMapRenderer

~~~java
public org.maplibre.android.maps.renderer.surfaceview.GLSurfaceViewMapRenderer(android.content.Context, org.maplibre.android.maps.renderer.surfaceview.MapLibreGLSurfaceView, java.lang.String);
~~~

## org.maplibre.android.maps.renderer.surfaceview.MapLibreGLSurfaceView

~~~java
public org.maplibre.android.maps.renderer.surfaceview.MapLibreGLSurfaceView(android.content.Context);
public org.maplibre.android.maps.renderer.surfaceview.MapLibreGLSurfaceView(android.content.Context, android.util.AttributeSet);
public void setPreserveEGLContextOnPause(boolean);
public boolean getPreserveEGLContextOnPause();
public void setRenderer(org.maplibre.android.maps.renderer.surfaceview.SurfaceViewMapRenderer);
public void setEGLContextFactory(android.opengl.GLSurfaceView$EGLContextFactory);
public void setEGLWindowSurfaceFactory(android.opengl.GLSurfaceView$EGLWindowSurfaceFactory);
public void setEGLConfigChooser(android.opengl.GLSurfaceView$EGLConfigChooser);
~~~

## org.maplibre.android.maps.renderer.surfaceview.MapLibreSurfaceView

~~~java
public org.maplibre.android.maps.renderer.surfaceview.MapLibreSurfaceView(android.content.Context);
public org.maplibre.android.maps.renderer.surfaceview.MapLibreSurfaceView(android.content.Context, android.util.AttributeSet);
public void setDetachedListener(org.maplibre.android.maps.renderer.surfaceview.MapLibreSurfaceView$OnSurfaceViewDetachedListener);
public void setRenderer(org.maplibre.android.maps.renderer.surfaceview.SurfaceViewMapRenderer);
public void setRenderingRefreshMode(org.maplibre.android.maps.renderer.MapRenderer$RenderingRefreshMode);
public org.maplibre.android.maps.renderer.MapRenderer$RenderingRefreshMode getRenderingRefreshMode();
public void requestRender();
public void surfaceCreated(android.view.SurfaceHolder);
public void surfaceDestroyed(android.view.SurfaceHolder);
public void surfaceChanged(android.view.SurfaceHolder, int, int, int);
public void surfaceRedrawNeededAsync(android.view.SurfaceHolder, java.lang.Runnable);
public void surfaceRedrawNeeded(android.view.SurfaceHolder);
public void onPause();
public void onResume();
public void queueEvent(java.lang.Runnable);
public void waitForEmpty();
~~~

## org.maplibre.android.maps.renderer.surfaceview.MapLibreSurfaceView$OnSurfaceViewDetachedListener

~~~java
public abstract void onSurfaceViewDetached();
~~~

## org.maplibre.android.maps.renderer.surfaceview.MapLibreSurfaceView$RenderThreadManager

~~~java
~~~

## org.maplibre.android.maps.renderer.surfaceview.SurfaceViewMapRenderer

~~~java
public org.maplibre.android.maps.renderer.surfaceview.SurfaceViewMapRenderer(android.content.Context, org.maplibre.android.maps.renderer.surfaceview.MapLibreSurfaceView, java.lang.String);
public android.view.View getView();
public void onStop();
public void onPause();
public void onDestroy();
public void onStart();
public void onResume();
public void onSurfaceCreated(android.view.Surface);
public void onSurfaceDestroyed();
public void onSurfaceChanged(int, int);
public void onDrawFrame();
public void requestRender();
public void queueEvent(java.lang.Runnable);
public void waitForEmpty();
public void setRenderingRefreshMode(org.maplibre.android.maps.renderer.MapRenderer$RenderingRefreshMode);
public org.maplibre.android.maps.renderer.MapRenderer$RenderingRefreshMode getRenderingRefreshMode();
~~~

## org.maplibre.android.maps.renderer.textureview.GLTextureViewRenderThread

~~~java
public org.maplibre.android.maps.renderer.textureview.GLTextureViewRenderThread(android.view.TextureView, org.maplibre.android.maps.renderer.textureview.TextureViewMapRenderer);
public void run();
public void onSurfaceTextureUpdated(android.graphics.SurfaceTexture);
public boolean onSurfaceTextureDestroyed(android.graphics.SurfaceTexture);
public void onSurfaceTextureSizeChanged(android.graphics.SurfaceTexture, int, int);
public void onSurfaceTextureAvailable(android.graphics.SurfaceTexture, int, int);
~~~

## org.maplibre.android.maps.renderer.textureview.TextureViewMapRenderer

~~~java
public org.maplibre.android.maps.renderer.textureview.TextureViewMapRenderer(android.content.Context, android.view.TextureView, java.lang.String, boolean);
public void setRenderThread(org.maplibre.android.maps.renderer.textureview.TextureViewRenderThread);
public android.view.View getView();
public void requestRender();
public void queueEvent(java.lang.Runnable);
public void waitForEmpty();
public void onStop();
public void onStart();
public void onDestroy();
public boolean isTranslucentSurface();
public void setRenderingRefreshMode(org.maplibre.android.maps.renderer.MapRenderer$RenderingRefreshMode);
public org.maplibre.android.maps.renderer.MapRenderer$RenderingRefreshMode getRenderingRefreshMode();
~~~

## org.maplibre.android.maps.widgets.CompassView

~~~java
public org.maplibre.android.maps.widgets.CompassView(android.content.Context);
public org.maplibre.android.maps.widgets.CompassView(android.content.Context, android.util.AttributeSet);
public org.maplibre.android.maps.widgets.CompassView(android.content.Context, android.util.AttributeSet, int);
public void injectCompassAnimationListener(org.maplibre.android.maps.MapLibreMap$OnCompassAnimationListener);
public void isAnimating(boolean);
public void resetAnimation();
public boolean isHidden();
public boolean isFacingNorth();
public void setEnabled(boolean);
public void update(double);
public void fadeCompassViewFacingNorth(boolean);
public boolean isFadeCompassViewFacingNorth();
public void setCompassImage(android.graphics.drawable.Drawable);
public android.graphics.drawable.Drawable getCompassImage();
public void run();
~~~

## org.maplibre.android.net.ConnectivityListener

~~~java
public abstract void onNetworkStateChanged(boolean);
~~~

## org.maplibre.android.net.ConnectivityReceiver

~~~java
public static synchronized org.maplibre.android.net.ConnectivityReceiver instance(android.content.Context);
public void activate();
public void deactivate();
public void onReceive(android.content.Context, android.content.Intent);
public void setConnected(java.lang.Boolean);
public void addListener(org.maplibre.android.net.ConnectivityListener);
public void removeListener(org.maplibre.android.net.ConnectivityListener);
public boolean isConnected();
~~~

## org.maplibre.android.offline.OfflineGeometryRegionDefinition

~~~java
public java.lang.String getStyleURL();
public final org.maplibre.geojson.Geometry getGeometry();
public double getMinZoom();
public double getMaxZoom();
public float getPixelRatio();
public boolean getIncludeIdeographs();
public org.maplibre.android.offline.OfflineGeometryRegionDefinition(java.lang.String, org.maplibre.geojson.Geometry, double, double, float);
public org.maplibre.android.offline.OfflineGeometryRegionDefinition(java.lang.String, org.maplibre.geojson.Geometry, double, double, float, boolean);
public org.maplibre.android.offline.OfflineGeometryRegionDefinition(android.os.Parcel);
public org.maplibre.android.geometry.LatLngBounds getBounds();
public java.lang.String getType();
public int describeContents();
public void writeToParcel(android.os.Parcel, int);
~~~

## org.maplibre.android.offline.OfflineGeometryRegionDefinition$Companion

~~~java
public org.maplibre.android.offline.OfflineGeometryRegionDefinition$Companion(kotlin.jvm.internal.DefaultConstructorMarker);
~~~

## org.maplibre.android.offline.OfflineManager

~~~java
public final void listOfflineRegions(org.maplibre.android.offline.OfflineManager$ListOfflineRegionsCallback);
public final void getOfflineRegion(long, org.maplibre.android.offline.OfflineManager$GetOfflineRegionCallback);
public final void mergeOfflineRegions(java.lang.String, org.maplibre.android.offline.OfflineManager$MergeOfflineRegionsCallback);
public final void resetDatabase(org.maplibre.android.offline.OfflineManager$FileSourceCallback);
public final void packDatabase(org.maplibre.android.offline.OfflineManager$FileSourceCallback);
public final void invalidateAmbientCache(org.maplibre.android.offline.OfflineManager$FileSourceCallback);
public final void clearAmbientCache(org.maplibre.android.offline.OfflineManager$FileSourceCallback);
public final void setMaximumAmbientCacheSize(long, org.maplibre.android.offline.OfflineManager$FileSourceCallback);
public final void createOfflineRegion(org.maplibre.android.offline.OfflineRegionDefinition, byte[], org.maplibre.android.offline.OfflineManager$CreateOfflineRegionCallback);
public final native void setOfflineMapboxTileCountLimit(long);
public final native void runPackDatabaseAutomatically(boolean);
public final native void putResourceWithUrl(java.lang.String, byte[], long, long, java.lang.String, boolean);
public static final synchronized org.maplibre.android.offline.OfflineManager getInstance(android.content.Context);
public static final android.os.Handler access$getHandler$p(org.maplibre.android.offline.OfflineManager);
public static final org.maplibre.android.storage.FileSource access$getFileSource$p(org.maplibre.android.offline.OfflineManager);
public static final android.content.Context access$getContext$p(org.maplibre.android.offline.OfflineManager);
public static final org.maplibre.android.offline.OfflineManager access$getInstance$cp();
public static final void access$setInstance$cp(org.maplibre.android.offline.OfflineManager);
public org.maplibre.android.offline.OfflineManager(android.content.Context, kotlin.jvm.internal.DefaultConstructorMarker);
~~~

## org.maplibre.android.offline.OfflineManager$Companion

~~~java
public final synchronized org.maplibre.android.offline.OfflineManager getInstance(android.content.Context);
public static final void access$copyTempDatabaseFile(org.maplibre.android.offline.OfflineManager$Companion, java.io.File, java.io.File);
public org.maplibre.android.offline.OfflineManager$Companion(kotlin.jvm.internal.DefaultConstructorMarker);
~~~

## org.maplibre.android.offline.OfflineManager$CreateOfflineRegionCallback

~~~java
public abstract void onCreate(org.maplibre.android.offline.OfflineRegion);
public abstract void onError(java.lang.String);
~~~

## org.maplibre.android.offline.OfflineManager$FileSourceCallback

~~~java
public abstract void onSuccess();
public abstract void onError(java.lang.String);
~~~

## org.maplibre.android.offline.OfflineManager$GetOfflineRegionCallback

~~~java
public abstract void onRegion(org.maplibre.android.offline.OfflineRegion);
public abstract void onRegionNotFound();
public abstract void onError(java.lang.String);
~~~

## org.maplibre.android.offline.OfflineManager$ListOfflineRegionsCallback

~~~java
public abstract void onList(org.maplibre.android.offline.OfflineRegion[]);
public abstract void onError(java.lang.String);
~~~

## org.maplibre.android.offline.OfflineManager$MergeOfflineRegionsCallback

~~~java
public abstract void onMerge(org.maplibre.android.offline.OfflineRegion[]);
public abstract void onError(java.lang.String);
~~~

## org.maplibre.android.offline.OfflineRegion

~~~java
public final long getId();
public final org.maplibre.android.offline.OfflineRegionDefinition getDefinition();
public final byte[] getMetadata();
public final boolean isDeliveringInactiveMessages();
public final void setDeliverInactiveMessages(boolean);
public final void setObserver(org.maplibre.android.offline.OfflineRegion$OfflineRegionObserver);
public final void setDownloadState(int);
public final void getStatus(org.maplibre.android.offline.OfflineRegion$OfflineRegionStatusCallback);
public final void delete(org.maplibre.android.offline.OfflineRegion$OfflineRegionDeleteCallback);
public final void invalidate(org.maplibre.android.offline.OfflineRegion$OfflineRegionInvalidateCallback);
public final void updateMetadata(byte[], org.maplibre.android.offline.OfflineRegion$OfflineRegionUpdateMetadataCallback);
public static final boolean access$deliverMessages(org.maplibre.android.offline.OfflineRegion);
public static final android.os.Handler access$getHandler$p(org.maplibre.android.offline.OfflineRegion);
public static final org.maplibre.android.storage.FileSource access$getFileSource$p(org.maplibre.android.offline.OfflineRegion);
public static final void access$setDeleted$p(org.maplibre.android.offline.OfflineRegion, boolean);
public static final void access$setMetadata$p(org.maplibre.android.offline.OfflineRegion, byte[]);
~~~

## org.maplibre.android.offline.OfflineRegion$Companion

~~~java
public org.maplibre.android.offline.OfflineRegion$Companion(kotlin.jvm.internal.DefaultConstructorMarker);
~~~

## org.maplibre.android.offline.OfflineRegion$DownloadState

~~~java
~~~

## org.maplibre.android.offline.OfflineRegion$OfflineRegionDeleteCallback

~~~java
public abstract void onDelete();
public abstract void onError(java.lang.String);
~~~

## org.maplibre.android.offline.OfflineRegion$OfflineRegionInvalidateCallback

~~~java
public abstract void onInvalidate();
public abstract void onError(java.lang.String);
~~~

## org.maplibre.android.offline.OfflineRegion$OfflineRegionObserver

~~~java
public abstract void onStatusChanged(org.maplibre.android.offline.OfflineRegionStatus);
public abstract void onError(org.maplibre.android.offline.OfflineRegionError);
public abstract void mapboxTileCountLimitExceeded(long);
~~~

## org.maplibre.android.offline.OfflineRegion$OfflineRegionStatusCallback

~~~java
public abstract void onStatus(org.maplibre.android.offline.OfflineRegionStatus);
public abstract void onError(java.lang.String);
~~~

## org.maplibre.android.offline.OfflineRegion$OfflineRegionUpdateMetadataCallback

~~~java
public abstract void onUpdate(byte[]);
public abstract void onError(java.lang.String);
~~~

## org.maplibre.android.offline.OfflineRegionDefinition

~~~java
public abstract org.maplibre.android.geometry.LatLngBounds getBounds();
public abstract java.lang.String getStyleURL();
public abstract double getMinZoom();
public abstract double getMaxZoom();
public abstract float getPixelRatio();
public abstract boolean getIncludeIdeographs();
public abstract java.lang.String getType();
~~~

## org.maplibre.android.offline.OfflineRegionError

~~~java
public final java.lang.String getReason();
public final java.lang.String getMessage();
public boolean equals(java.lang.Object);
public int hashCode();
public java.lang.String toString();
~~~

## org.maplibre.android.offline.OfflineRegionError$Companion

~~~java
public org.maplibre.android.offline.OfflineRegionError$Companion(kotlin.jvm.internal.DefaultConstructorMarker);
~~~

## org.maplibre.android.offline.OfflineRegionError$ErrorReason

~~~java
~~~

## org.maplibre.android.offline.OfflineRegionStatus

~~~java
public final int getDownloadState();
public final long getCompletedResourceCount();
public final long getCompletedResourceSize();
public final long getCompletedTileCount();
public final long getCompletedTileSize();
public final long getRequiredResourceCount();
public final boolean isRequiredResourceCountPrecise();
public final boolean isComplete();
~~~

## org.maplibre.android.offline.OfflineTilePyramidRegionDefinition

~~~java
public java.lang.String getStyleURL();
public org.maplibre.android.geometry.LatLngBounds getBounds();
public double getMinZoom();
public double getMaxZoom();
public float getPixelRatio();
public boolean getIncludeIdeographs();
public org.maplibre.android.offline.OfflineTilePyramidRegionDefinition(java.lang.String, org.maplibre.android.geometry.LatLngBounds, double, double, float);
public org.maplibre.android.offline.OfflineTilePyramidRegionDefinition(java.lang.String, org.maplibre.android.geometry.LatLngBounds, double, double, float, boolean);
public org.maplibre.android.offline.OfflineTilePyramidRegionDefinition(android.os.Parcel);
public java.lang.String getType();
public int describeContents();
public void writeToParcel(android.os.Parcel, int);
~~~

## org.maplibre.android.offline.OfflineTilePyramidRegionDefinition$Companion

~~~java
public org.maplibre.android.offline.OfflineTilePyramidRegionDefinition$Companion(kotlin.jvm.internal.DefaultConstructorMarker);
~~~

## org.maplibre.android.snapshotter.MapSnaphotUtil

~~~java
public final int calculateInSampleSize(android.graphics.BitmapFactory$Options, int, int);
~~~

## org.maplibre.android.snapshotter.MapSnapshot

~~~java
public final long getNativePtr();
public final android.graphics.Bitmap getBitmap();
public final java.lang.String[] getAttributions();
public final boolean isShowLogo();
public final boolean isShowAttribution();
public final native android.graphics.PointF pixelForLatLng(org.maplibre.android.geometry.LatLng);
public final native org.maplibre.android.geometry.LatLng latLngForPixel(android.graphics.PointF);
~~~

## org.maplibre.android.snapshotter.MapSnapshotter

~~~java
public org.maplibre.android.snapshotter.MapSnapshotter(android.content.Context, org.maplibre.android.snapshotter.MapSnapshotter$Options);
public final void start(org.maplibre.android.snapshotter.MapSnapshotter$SnapshotReadyCallback, org.maplibre.android.snapshotter.MapSnapshotter$ErrorHandler);
public final native void setSize(int, int);
public final native void setCameraPosition(org.maplibre.android.camera.CameraPosition);
public final native void setRegion(org.maplibre.android.geometry.LatLngBounds);
public final native void setPadding(int, int, int, int);
public final native void setStyleUrl(java.lang.String);
public final native void setStyleJson(java.lang.String);
public final void addImage(java.lang.String, android.graphics.Bitmap, boolean);
public final void cancel();
public final void setObserver(org.maplibre.android.snapshotter.MapSnapshotter$Observer);
public final org.maplibre.android.style.layers.Layer getLayer(java.lang.String);
public final org.maplibre.android.style.sources.Source getSource(java.lang.String);
public final void start(org.maplibre.android.snapshotter.MapSnapshotter$SnapshotReadyCallback);
~~~

## org.maplibre.android.snapshotter.MapSnapshotter$Companion

~~~java
public org.maplibre.android.snapshotter.MapSnapshotter$Companion(kotlin.jvm.internal.DefaultConstructorMarker);
~~~

## org.maplibre.android.snapshotter.MapSnapshotter$ErrorHandler

~~~java
public abstract void onError(java.lang.String);
~~~

## org.maplibre.android.snapshotter.MapSnapshotter$Observer

~~~java
public abstract void onDidFinishLoadingStyle();
public abstract void onStyleImageMissing(java.lang.String);
~~~

## org.maplibre.android.snapshotter.MapSnapshotter$Options

~~~java
public org.maplibre.android.snapshotter.MapSnapshotter$Options(int, int);
public final float getPixelRatio();
public final int getWidth();
public final int getHeight();
public final org.maplibre.android.geometry.LatLngBounds getRegion();
public final int[] getRegionPadding();
public final org.maplibre.android.camera.CameraPosition getCameraPosition();
public final boolean getShowLogo();
public final void setShowLogo(boolean);
public final boolean getShowAttribution();
public final void setShowAttribution(boolean);
public final java.lang.String getLocalIdeographFontFamily();
public final java.lang.String getApiBaseUri();
public final org.maplibre.android.maps.Style$Builder getBuilder();
public final org.maplibre.android.snapshotter.MapSnapshotter$Options withStyleBuilder(org.maplibre.android.maps.Style$Builder);
public final org.maplibre.android.snapshotter.MapSnapshotter$Options withStyle(java.lang.String);
public final org.maplibre.android.snapshotter.MapSnapshotter$Options withStyleJson(java.lang.String);
public final org.maplibre.android.snapshotter.MapSnapshotter$Options withRegion(org.maplibre.android.geometry.LatLngBounds);
public final org.maplibre.android.snapshotter.MapSnapshotter$Options withPadding(int, int, int, int);
public final org.maplibre.android.snapshotter.MapSnapshotter$Options withPixelRatio(float);
public final org.maplibre.android.snapshotter.MapSnapshotter$Options withCameraPosition(org.maplibre.android.camera.CameraPosition);
public final org.maplibre.android.snapshotter.MapSnapshotter$Options withLogo(boolean);
public final org.maplibre.android.snapshotter.MapSnapshotter$Options withAttribution(boolean);
public final org.maplibre.android.snapshotter.MapSnapshotter$Options withLocalIdeographFontFamily(java.lang.String);
public final org.maplibre.android.snapshotter.MapSnapshotter$Options withLocalIdeographFontFamily(java.lang.String...);
public final org.maplibre.android.snapshotter.MapSnapshotter$Options withApiBaseUrl(java.lang.String);
public final org.maplibre.android.snapshotter.MapSnapshotter$Options withApiBaseUri(java.lang.String);
public final java.lang.String getStyleUrl();
public final java.lang.String getStyleUri();
public final java.lang.String getStyleJson();
~~~

## org.maplibre.android.snapshotter.MapSnapshotter$SnapshotReadyCallback

~~~java
public abstract void onSnapshotReady(org.maplibre.android.snapshotter.MapSnapshot);
~~~

## org.maplibre.android.snapshotter.MapSnapshotterKt

~~~java
public static final android.text.Spanned fromHTML(java.lang.String);
~~~

## org.maplibre.android.storage.FileSource

~~~java
public static synchronized org.maplibre.android.storage.FileSource getInstance(android.content.Context);
public static boolean isExternalStorageReadable();
public static void initializeFileDirsPaths(android.content.Context);
public static java.lang.String getResourcesCachePath(android.content.Context);
public static java.lang.String getInternalCachePath(android.content.Context);
public static void setResourcesCachePath(android.content.Context, java.lang.String, org.maplibre.android.storage.FileSource$ResourcesCachePathChangeCallback);
public static void setResourcesCachePath(java.lang.String, org.maplibre.android.storage.FileSource$ResourcesCachePathChangeCallback);
public native void setTileServerOptions(org.maplibre.android.util.TileServerOptions);
public native boolean isActivated();
public native void activate();
public native void deactivate();
public native void setApiKey(java.lang.String);
public native java.lang.String getApiKey();
public native void setApiBaseUrl(java.lang.String);
public native java.lang.String getApiBaseUrl();
public native void setResourceTransform(org.maplibre.android.storage.FileSource$ResourceTransformCallback);
~~~

## org.maplibre.android.storage.FileSource$ResourceTransformCallback

~~~java
public abstract java.lang.String onURL(int, java.lang.String);
~~~

## org.maplibre.android.storage.FileSource$ResourcesCachePathChangeCallback

~~~java
public abstract void onSuccess(java.lang.String);
public abstract void onError(java.lang.String);
~~~

## org.maplibre.android.storage.Resource

~~~java
public org.maplibre.android.storage.Resource();
~~~

## org.maplibre.android.storage.Resource$Kind

~~~java
~~~

## org.maplibre.android.style.expressions.Expression

~~~java
public org.maplibre.android.style.expressions.Expression(java.lang.String, org.maplibre.android.style.expressions.Expression...);
public static org.maplibre.android.style.expressions.Expression literal(java.lang.Number);
public static org.maplibre.android.style.expressions.Expression literal(java.lang.String);
public static org.maplibre.android.style.expressions.Expression literal(boolean);
public static org.maplibre.android.style.expressions.Expression literal(java.lang.Object);
public static org.maplibre.android.style.expressions.Expression literal(java.lang.Object[]);
public static org.maplibre.android.style.expressions.Expression color(int);
public static org.maplibre.android.style.expressions.Expression rgb(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression rgb(java.lang.Number, java.lang.Number, java.lang.Number);
public static org.maplibre.android.style.expressions.Expression rgba(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression rgba(java.lang.Number, java.lang.Number, java.lang.Number, java.lang.Number);
public static org.maplibre.android.style.expressions.Expression toRgba(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression eq(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression eq(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression eq(org.maplibre.android.style.expressions.Expression, boolean);
public static org.maplibre.android.style.expressions.Expression eq(org.maplibre.android.style.expressions.Expression, java.lang.String);
public static org.maplibre.android.style.expressions.Expression eq(org.maplibre.android.style.expressions.Expression, java.lang.String, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression eq(org.maplibre.android.style.expressions.Expression, java.lang.Number);
public static org.maplibre.android.style.expressions.Expression neq(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression neq(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression neq(org.maplibre.android.style.expressions.Expression, boolean);
public static org.maplibre.android.style.expressions.Expression neq(org.maplibre.android.style.expressions.Expression, java.lang.String);
public static org.maplibre.android.style.expressions.Expression neq(org.maplibre.android.style.expressions.Expression, java.lang.String, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression neq(org.maplibre.android.style.expressions.Expression, java.lang.Number);
public static org.maplibre.android.style.expressions.Expression gt(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression gt(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression gt(org.maplibre.android.style.expressions.Expression, java.lang.Number);
public static org.maplibre.android.style.expressions.Expression gt(org.maplibre.android.style.expressions.Expression, java.lang.String);
public static org.maplibre.android.style.expressions.Expression gt(org.maplibre.android.style.expressions.Expression, java.lang.String, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression lt(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression lt(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression lt(org.maplibre.android.style.expressions.Expression, java.lang.Number);
public static org.maplibre.android.style.expressions.Expression lt(org.maplibre.android.style.expressions.Expression, java.lang.String);
public static org.maplibre.android.style.expressions.Expression lt(org.maplibre.android.style.expressions.Expression, java.lang.String, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression gte(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression gte(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression gte(org.maplibre.android.style.expressions.Expression, java.lang.Number);
public static org.maplibre.android.style.expressions.Expression gte(org.maplibre.android.style.expressions.Expression, java.lang.String);
public static org.maplibre.android.style.expressions.Expression gte(org.maplibre.android.style.expressions.Expression, java.lang.String, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression lte(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression lte(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression lte(org.maplibre.android.style.expressions.Expression, java.lang.Number);
public static org.maplibre.android.style.expressions.Expression lte(org.maplibre.android.style.expressions.Expression, java.lang.String);
public static org.maplibre.android.style.expressions.Expression lte(org.maplibre.android.style.expressions.Expression, java.lang.String, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression all(org.maplibre.android.style.expressions.Expression...);
public static org.maplibre.android.style.expressions.Expression any(org.maplibre.android.style.expressions.Expression...);
public static org.maplibre.android.style.expressions.Expression not(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression not(boolean);
public static org.maplibre.android.style.expressions.Expression switchCase(org.maplibre.android.style.expressions.Expression...);
public static org.maplibre.android.style.expressions.Expression match(org.maplibre.android.style.expressions.Expression...);
public static org.maplibre.android.style.expressions.Expression match(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression$Stop...);
public static org.maplibre.android.style.expressions.Expression coalesce(org.maplibre.android.style.expressions.Expression...);
public static org.maplibre.android.style.expressions.Expression properties();
public static org.maplibre.android.style.expressions.Expression geometryType();
public static org.maplibre.android.style.expressions.Expression id();
public static org.maplibre.android.style.expressions.Expression featureState(java.lang.String);
public static org.maplibre.android.style.expressions.Expression accumulated();
public static org.maplibre.android.style.expressions.Expression heatmapDensity();
public static org.maplibre.android.style.expressions.Expression lineProgress();
public static org.maplibre.android.style.expressions.Expression at(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression at(java.lang.Number, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression in(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression indexOf(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression indexOf(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression slice(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression slice(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression in(java.lang.Number, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression in(java.lang.String, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression distance(org.maplibre.geojson.GeoJson);
public static org.maplibre.android.style.expressions.Expression within(org.maplibre.geojson.Polygon);
public static org.maplibre.android.style.expressions.Expression get(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression get(java.lang.String);
public static org.maplibre.android.style.expressions.Expression get(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression get(java.lang.String, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression has(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression has(java.lang.String);
public static org.maplibre.android.style.expressions.Expression has(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression has(java.lang.String, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression length(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression length(java.lang.String);
public static org.maplibre.android.style.expressions.Expression ln2();
public static org.maplibre.android.style.expressions.Expression pi();
public static org.maplibre.android.style.expressions.Expression e();
public static org.maplibre.android.style.expressions.Expression sum(org.maplibre.android.style.expressions.Expression...);
public static org.maplibre.android.style.expressions.Expression sum(java.lang.Number...);
public static org.maplibre.android.style.expressions.Expression product(org.maplibre.android.style.expressions.Expression...);
public static org.maplibre.android.style.expressions.Expression product(java.lang.Number...);
public static org.maplibre.android.style.expressions.Expression subtract(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression subtract(java.lang.Number);
public static org.maplibre.android.style.expressions.Expression subtract(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression subtract(java.lang.Number, java.lang.Number);
public static org.maplibre.android.style.expressions.Expression division(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression division(java.lang.Number, java.lang.Number);
public static org.maplibre.android.style.expressions.Expression mod(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression mod(java.lang.Number, java.lang.Number);
public static org.maplibre.android.style.expressions.Expression pow(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression pow(java.lang.Number, java.lang.Number);
public static org.maplibre.android.style.expressions.Expression sqrt(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression sqrt(java.lang.Number);
public static org.maplibre.android.style.expressions.Expression log10(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression log10(java.lang.Number);
public static org.maplibre.android.style.expressions.Expression ln(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression ln(java.lang.Number);
public static org.maplibre.android.style.expressions.Expression log2(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression log2(java.lang.Number);
public static org.maplibre.android.style.expressions.Expression sin(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression sin(java.lang.Number);
public static org.maplibre.android.style.expressions.Expression cos(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression cos(java.lang.Number);
public static org.maplibre.android.style.expressions.Expression tan(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression tan(java.lang.Number);
public static org.maplibre.android.style.expressions.Expression asin(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression asin(java.lang.Number);
public static org.maplibre.android.style.expressions.Expression acos(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression acos(java.lang.Number);
public static org.maplibre.android.style.expressions.Expression atan(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression atan(java.lang.Number);
public static org.maplibre.android.style.expressions.Expression min(org.maplibre.android.style.expressions.Expression...);
public static org.maplibre.android.style.expressions.Expression min(java.lang.Number...);
public static org.maplibre.android.style.expressions.Expression max(org.maplibre.android.style.expressions.Expression...);
public static org.maplibre.android.style.expressions.Expression max(java.lang.Number...);
public static org.maplibre.android.style.expressions.Expression round(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression round(java.lang.Number);
public static org.maplibre.android.style.expressions.Expression abs(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression abs(java.lang.Number);
public static org.maplibre.android.style.expressions.Expression ceil(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression ceil(java.lang.Number);
public static org.maplibre.android.style.expressions.Expression floor(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression floor(java.lang.Number);
public static org.maplibre.android.style.expressions.Expression resolvedLocale(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression isSupportedScript(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression isSupportedScript(java.lang.String);
public static org.maplibre.android.style.expressions.Expression upcase(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression upcase(java.lang.String);
public static org.maplibre.android.style.expressions.Expression downcase(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression downcase(java.lang.String);
public static org.maplibre.android.style.expressions.Expression concat(org.maplibre.android.style.expressions.Expression...);
public static org.maplibre.android.style.expressions.Expression concat(java.lang.String...);
public static org.maplibre.android.style.expressions.Expression array(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression typeOf(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression string(org.maplibre.android.style.expressions.Expression...);
public static org.maplibre.android.style.expressions.Expression number(org.maplibre.android.style.expressions.Expression...);
public static org.maplibre.android.style.expressions.Expression numberFormat(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression$NumberFormatOption...);
public static org.maplibre.android.style.expressions.Expression numberFormat(java.lang.Number, org.maplibre.android.style.expressions.Expression$NumberFormatOption...);
public static org.maplibre.android.style.expressions.Expression bool(org.maplibre.android.style.expressions.Expression...);
public static org.maplibre.android.style.expressions.Expression collator(boolean, boolean, java.util.Locale);
public static org.maplibre.android.style.expressions.Expression collator(boolean, boolean);
public static org.maplibre.android.style.expressions.Expression collator(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression collator(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression format(org.maplibre.android.style.expressions.Expression$FormatEntry...);
public static org.maplibre.android.style.expressions.Expression$FormatEntry formatEntry(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression$FormatOption...);
public static org.maplibre.android.style.expressions.Expression$FormatEntry formatEntry(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression$FormatEntry formatEntry(java.lang.String, org.maplibre.android.style.expressions.Expression$FormatOption...);
public static org.maplibre.android.style.expressions.Expression$FormatEntry formatEntry(java.lang.String);
public static org.maplibre.android.style.expressions.Expression image(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression object(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression toString(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression toNumber(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression toBool(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression toColor(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression toPadding(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression let(org.maplibre.android.style.expressions.Expression...);
public static org.maplibre.android.style.expressions.Expression var(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression var(java.lang.String);
public static org.maplibre.android.style.expressions.Expression zoom();
public static org.maplibre.android.style.expressions.Expression$Stop stop(java.lang.Object, java.lang.Object);
public static org.maplibre.android.style.expressions.Expression step(java.lang.Number, org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression...);
public static org.maplibre.android.style.expressions.Expression step(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression...);
public static org.maplibre.android.style.expressions.Expression step(java.lang.Number, org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression$Stop...);
public static org.maplibre.android.style.expressions.Expression step(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression$Stop...);
public static org.maplibre.android.style.expressions.Expression step(java.lang.Number, java.lang.Number, org.maplibre.android.style.expressions.Expression...);
public static org.maplibre.android.style.expressions.Expression step(org.maplibre.android.style.expressions.Expression, java.lang.Number, org.maplibre.android.style.expressions.Expression...);
public static org.maplibre.android.style.expressions.Expression step(java.lang.Number, java.lang.Number, org.maplibre.android.style.expressions.Expression$Stop...);
public static org.maplibre.android.style.expressions.Expression step(org.maplibre.android.style.expressions.Expression, java.lang.Number, org.maplibre.android.style.expressions.Expression$Stop...);
public static org.maplibre.android.style.expressions.Expression interpolate(org.maplibre.android.style.expressions.Expression$Interpolator, org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression...);
public static org.maplibre.android.style.expressions.Expression interpolate(org.maplibre.android.style.expressions.Expression$Interpolator, org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression$Stop...);
public static org.maplibre.android.style.expressions.Expression$Interpolator linear();
public static org.maplibre.android.style.expressions.Expression$Interpolator exponential(java.lang.Number);
public static org.maplibre.android.style.expressions.Expression$Interpolator exponential(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression$Interpolator cubicBezier(org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression$Interpolator cubicBezier(java.lang.Number, java.lang.Number, java.lang.Number, java.lang.Number);
public java.lang.Object[] toArray();
public java.lang.String toString();
public static org.maplibre.android.style.expressions.Expression raw(java.lang.String);
public boolean equals(java.lang.Object);
public int hashCode();
~~~

## org.maplibre.android.style.expressions.Expression$Array

~~~java
public org.maplibre.android.style.expressions.Expression$Array();
~~~

## org.maplibre.android.style.expressions.Expression$Converter

~~~java
public org.maplibre.android.style.expressions.Expression$Converter();
public static org.maplibre.android.style.expressions.Expression convert(com.google.gson.JsonArray);
public static org.maplibre.android.style.expressions.Expression convert(com.google.gson.JsonElement);
public static org.maplibre.android.style.expressions.Expression convert(java.lang.String);
~~~

## org.maplibre.android.style.expressions.Expression$ExpressionLiteral

~~~java
public org.maplibre.android.style.expressions.Expression$ExpressionLiteral(java.lang.Object);
public java.lang.Object toValue();
public java.lang.Object[] toArray();
public java.lang.String toString();
public boolean equals(java.lang.Object);
public int hashCode();
~~~

## org.maplibre.android.style.expressions.Expression$FormatEntry

~~~java
~~~

## org.maplibre.android.style.expressions.Expression$FormatOption

~~~java
public static org.maplibre.android.style.expressions.Expression$FormatOption formatFontScale(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression$FormatOption formatFontScale(double);
public static org.maplibre.android.style.expressions.Expression$FormatOption formatTextFont(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression$FormatOption formatTextFont(java.lang.String[]);
public static org.maplibre.android.style.expressions.Expression$FormatOption formatTextColor(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression$FormatOption formatTextColor(int);
~~~

## org.maplibre.android.style.expressions.Expression$Interpolator

~~~java
~~~

## org.maplibre.android.style.expressions.Expression$NumberFormatOption

~~~java
public static org.maplibre.android.style.expressions.Expression$NumberFormatOption locale(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression$NumberFormatOption locale(java.lang.String);
public static org.maplibre.android.style.expressions.Expression$NumberFormatOption currency(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression$NumberFormatOption currency(java.lang.String);
public static org.maplibre.android.style.expressions.Expression$NumberFormatOption minFractionDigits(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression$NumberFormatOption minFractionDigits(int);
public static org.maplibre.android.style.expressions.Expression$NumberFormatOption maxFractionDigits(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.expressions.Expression$NumberFormatOption maxFractionDigits(int);
~~~

## org.maplibre.android.style.expressions.Expression$Stop

~~~java
~~~

## org.maplibre.android.style.layers.BackgroundLayer

~~~java
public org.maplibre.android.style.layers.BackgroundLayer(java.lang.String);
public org.maplibre.android.style.layers.BackgroundLayer withProperties(org.maplibre.android.style.layers.PropertyValue<?>...);
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getBackgroundColor();
public int getBackgroundColorAsInt();
public org.maplibre.android.style.layers.TransitionOptions getBackgroundColorTransition();
public void setBackgroundColorTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getBackgroundPattern();
public org.maplibre.android.style.layers.TransitionOptions getBackgroundPatternTransition();
public void setBackgroundPatternTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getBackgroundOpacity();
public org.maplibre.android.style.layers.TransitionOptions getBackgroundOpacityTransition();
public void setBackgroundOpacityTransition(org.maplibre.android.style.layers.TransitionOptions);
~~~

## org.maplibre.android.style.layers.CannotAddLayerException

~~~java
public org.maplibre.android.style.layers.CannotAddLayerException(java.lang.String);
~~~

## org.maplibre.android.style.layers.CircleLayer

~~~java
public org.maplibre.android.style.layers.CircleLayer(java.lang.String, java.lang.String);
public void setSourceLayer(java.lang.String);
public org.maplibre.android.style.layers.CircleLayer withSourceLayer(java.lang.String);
public java.lang.String getSourceId();
public java.lang.String getSourceLayer();
public void setFilter(org.maplibre.android.style.expressions.Expression);
public org.maplibre.android.style.layers.CircleLayer withFilter(org.maplibre.android.style.expressions.Expression);
public org.maplibre.android.style.expressions.Expression getFilter();
public org.maplibre.android.style.layers.CircleLayer withProperties(org.maplibre.android.style.layers.PropertyValue<?>...);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getCircleSortKey();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getCircleRadius();
public org.maplibre.android.style.layers.TransitionOptions getCircleRadiusTransition();
public void setCircleRadiusTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getCircleColor();
public int getCircleColorAsInt();
public org.maplibre.android.style.layers.TransitionOptions getCircleColorTransition();
public void setCircleColorTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getCircleBlur();
public org.maplibre.android.style.layers.TransitionOptions getCircleBlurTransition();
public void setCircleBlurTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getCircleOpacity();
public org.maplibre.android.style.layers.TransitionOptions getCircleOpacityTransition();
public void setCircleOpacityTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float[]> getCircleTranslate();
public org.maplibre.android.style.layers.TransitionOptions getCircleTranslateTransition();
public void setCircleTranslateTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getCircleTranslateAnchor();
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getCirclePitchScale();
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getCirclePitchAlignment();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getCircleStrokeWidth();
public org.maplibre.android.style.layers.TransitionOptions getCircleStrokeWidthTransition();
public void setCircleStrokeWidthTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getCircleStrokeColor();
public int getCircleStrokeColorAsInt();
public org.maplibre.android.style.layers.TransitionOptions getCircleStrokeColorTransition();
public void setCircleStrokeColorTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getCircleStrokeOpacity();
public org.maplibre.android.style.layers.TransitionOptions getCircleStrokeOpacityTransition();
public void setCircleStrokeOpacityTransition(org.maplibre.android.style.layers.TransitionOptions);
~~~

## org.maplibre.android.style.layers.ColorReliefLayer

~~~java
public org.maplibre.android.style.layers.ColorReliefLayer(java.lang.String, java.lang.String);
public void setSourceLayer(java.lang.String);
public org.maplibre.android.style.layers.ColorReliefLayer withSourceLayer(java.lang.String);
public java.lang.String getSourceId();
public java.lang.String getSourceLayer();
public void setFilter(org.maplibre.android.style.expressions.Expression);
public org.maplibre.android.style.layers.ColorReliefLayer withFilter(org.maplibre.android.style.expressions.Expression);
public org.maplibre.android.style.expressions.Expression getFilter();
public org.maplibre.android.style.layers.ColorReliefLayer withProperties(org.maplibre.android.style.layers.PropertyValue<?>...);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getColorReliefOpacity();
public org.maplibre.android.style.layers.TransitionOptions getColorReliefOpacityTransition();
public void setColorReliefOpacityTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getColorReliefColor();
public int getColorReliefColorAsInt();
~~~

## org.maplibre.android.style.layers.CustomLayer

~~~java
public org.maplibre.android.style.layers.CustomLayer(java.lang.String, long);
public void update();
~~~

## org.maplibre.android.style.layers.FillExtrusionLayer

~~~java
public org.maplibre.android.style.layers.FillExtrusionLayer(java.lang.String, java.lang.String);
public void setSourceLayer(java.lang.String);
public org.maplibre.android.style.layers.FillExtrusionLayer withSourceLayer(java.lang.String);
public java.lang.String getSourceId();
public java.lang.String getSourceLayer();
public void setFilter(org.maplibre.android.style.expressions.Expression);
public org.maplibre.android.style.layers.FillExtrusionLayer withFilter(org.maplibre.android.style.expressions.Expression);
public org.maplibre.android.style.expressions.Expression getFilter();
public org.maplibre.android.style.layers.FillExtrusionLayer withProperties(org.maplibre.android.style.layers.PropertyValue<?>...);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getFillExtrusionRoundedCornerDistance();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getFillExtrusionOpacity();
public org.maplibre.android.style.layers.TransitionOptions getFillExtrusionOpacityTransition();
public void setFillExtrusionOpacityTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getFillExtrusionColor();
public int getFillExtrusionColorAsInt();
public org.maplibre.android.style.layers.TransitionOptions getFillExtrusionColorTransition();
public void setFillExtrusionColorTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float[]> getFillExtrusionTranslate();
public org.maplibre.android.style.layers.TransitionOptions getFillExtrusionTranslateTransition();
public void setFillExtrusionTranslateTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getFillExtrusionTranslateAnchor();
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getFillExtrusionPattern();
public org.maplibre.android.style.layers.TransitionOptions getFillExtrusionPatternTransition();
public void setFillExtrusionPatternTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getFillExtrusionHeight();
public org.maplibre.android.style.layers.TransitionOptions getFillExtrusionHeightTransition();
public void setFillExtrusionHeightTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getFillExtrusionBase();
public org.maplibre.android.style.layers.TransitionOptions getFillExtrusionBaseTransition();
public void setFillExtrusionBaseTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Boolean> getFillExtrusionVerticalGradient();
~~~

## org.maplibre.android.style.layers.FillLayer

~~~java
public org.maplibre.android.style.layers.FillLayer(java.lang.String, java.lang.String);
public void setSourceLayer(java.lang.String);
public org.maplibre.android.style.layers.FillLayer withSourceLayer(java.lang.String);
public java.lang.String getSourceId();
public java.lang.String getSourceLayer();
public void setFilter(org.maplibre.android.style.expressions.Expression);
public org.maplibre.android.style.layers.FillLayer withFilter(org.maplibre.android.style.expressions.Expression);
public org.maplibre.android.style.expressions.Expression getFilter();
public org.maplibre.android.style.layers.FillLayer withProperties(org.maplibre.android.style.layers.PropertyValue<?>...);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getFillSortKey();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Boolean> getFillAntialias();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getFillOpacity();
public org.maplibre.android.style.layers.TransitionOptions getFillOpacityTransition();
public void setFillOpacityTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getFillColor();
public int getFillColorAsInt();
public org.maplibre.android.style.layers.TransitionOptions getFillColorTransition();
public void setFillColorTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getFillOutlineColor();
public int getFillOutlineColorAsInt();
public org.maplibre.android.style.layers.TransitionOptions getFillOutlineColorTransition();
public void setFillOutlineColorTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float[]> getFillTranslate();
public org.maplibre.android.style.layers.TransitionOptions getFillTranslateTransition();
public void setFillTranslateTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getFillTranslateAnchor();
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getFillPattern();
public org.maplibre.android.style.layers.TransitionOptions getFillPatternTransition();
public void setFillPatternTransition(org.maplibre.android.style.layers.TransitionOptions);
~~~

## org.maplibre.android.style.layers.HeatmapLayer

~~~java
public org.maplibre.android.style.layers.HeatmapLayer(java.lang.String, java.lang.String);
public void setSourceLayer(java.lang.String);
public org.maplibre.android.style.layers.HeatmapLayer withSourceLayer(java.lang.String);
public java.lang.String getSourceId();
public java.lang.String getSourceLayer();
public void setFilter(org.maplibre.android.style.expressions.Expression);
public org.maplibre.android.style.layers.HeatmapLayer withFilter(org.maplibre.android.style.expressions.Expression);
public org.maplibre.android.style.expressions.Expression getFilter();
public org.maplibre.android.style.layers.HeatmapLayer withProperties(org.maplibre.android.style.layers.PropertyValue<?>...);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getHeatmapRadius();
public org.maplibre.android.style.layers.TransitionOptions getHeatmapRadiusTransition();
public void setHeatmapRadiusTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getHeatmapWeight();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getHeatmapIntensity();
public org.maplibre.android.style.layers.TransitionOptions getHeatmapIntensityTransition();
public void setHeatmapIntensityTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getHeatmapColor();
public int getHeatmapColorAsInt();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getHeatmapOpacity();
public org.maplibre.android.style.layers.TransitionOptions getHeatmapOpacityTransition();
public void setHeatmapOpacityTransition(org.maplibre.android.style.layers.TransitionOptions);
~~~

## org.maplibre.android.style.layers.HillshadeLayer

~~~java
public org.maplibre.android.style.layers.HillshadeLayer(java.lang.String, java.lang.String);
public void setSourceLayer(java.lang.String);
public org.maplibre.android.style.layers.HillshadeLayer withSourceLayer(java.lang.String);
public java.lang.String getSourceId();
public org.maplibre.android.style.layers.HillshadeLayer withProperties(org.maplibre.android.style.layers.PropertyValue<?>...);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float[]> getHillshadeIlluminationDirection();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float[]> getHillshadeIlluminationAltitude();
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getHillshadeIlluminationAnchor();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getHillshadeExaggeration();
public org.maplibre.android.style.layers.TransitionOptions getHillshadeExaggerationTransition();
public void setHillshadeExaggerationTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.String[]> getHillshadeShadowColor();
public org.maplibre.android.style.layers.TransitionOptions getHillshadeShadowColorTransition();
public void setHillshadeShadowColorTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.String[]> getHillshadeHighlightColor();
public org.maplibre.android.style.layers.TransitionOptions getHillshadeHighlightColorTransition();
public void setHillshadeHighlightColorTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getHillshadeAccentColor();
public int getHillshadeAccentColorAsInt();
public org.maplibre.android.style.layers.TransitionOptions getHillshadeAccentColorTransition();
public void setHillshadeAccentColorTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getHillshadeMethod();
~~~

## org.maplibre.android.style.layers.Layer

~~~java
public org.maplibre.android.style.layers.Layer();
public void setProperties(org.maplibre.android.style.layers.PropertyValue<?>...);
public java.lang.String getId();
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getVisibility();
public float getMinZoom();
public float getMaxZoom();
public void setMinZoom(float);
public void setMaxZoom(float);
public long getNativePtr();
public void setDetached();
public boolean isDetached();
~~~

## org.maplibre.android.style.layers.LayoutPropertyValue

~~~java
public org.maplibre.android.style.layers.LayoutPropertyValue(java.lang.String, T);
~~~

## org.maplibre.android.style.layers.LineLayer

~~~java
public org.maplibre.android.style.layers.LineLayer(java.lang.String, java.lang.String);
public void setSourceLayer(java.lang.String);
public org.maplibre.android.style.layers.LineLayer withSourceLayer(java.lang.String);
public java.lang.String getSourceId();
public java.lang.String getSourceLayer();
public void setFilter(org.maplibre.android.style.expressions.Expression);
public org.maplibre.android.style.layers.LineLayer withFilter(org.maplibre.android.style.expressions.Expression);
public org.maplibre.android.style.expressions.Expression getFilter();
public org.maplibre.android.style.layers.LineLayer withProperties(org.maplibre.android.style.layers.PropertyValue<?>...);
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getLineCap();
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getLineJoin();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getLineMiterLimit();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getLineRoundLimit();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getLineSortKey();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getLineOpacity();
public org.maplibre.android.style.layers.TransitionOptions getLineOpacityTransition();
public void setLineOpacityTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getLineColor();
public int getLineColorAsInt();
public org.maplibre.android.style.layers.TransitionOptions getLineColorTransition();
public void setLineColorTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float[]> getLineTranslate();
public org.maplibre.android.style.layers.TransitionOptions getLineTranslateTransition();
public void setLineTranslateTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getLineTranslateAnchor();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getLineWidth();
public org.maplibre.android.style.layers.TransitionOptions getLineWidthTransition();
public void setLineWidthTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getLineGapWidth();
public org.maplibre.android.style.layers.TransitionOptions getLineGapWidthTransition();
public void setLineGapWidthTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getLineOffset();
public org.maplibre.android.style.layers.TransitionOptions getLineOffsetTransition();
public void setLineOffsetTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getLineBlur();
public org.maplibre.android.style.layers.TransitionOptions getLineBlurTransition();
public void setLineBlurTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float[]> getLineDasharray();
public org.maplibre.android.style.layers.TransitionOptions getLineDasharrayTransition();
public void setLineDasharrayTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getLinePattern();
public org.maplibre.android.style.layers.TransitionOptions getLinePatternTransition();
public void setLinePatternTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getLineGradient();
public int getLineGradientAsInt();
~~~

## org.maplibre.android.style.layers.PaintPropertyValue

~~~java
public org.maplibre.android.style.layers.PaintPropertyValue(java.lang.String, T);
~~~

## org.maplibre.android.style.layers.Property

~~~java
~~~

## org.maplibre.android.style.layers.Property$ANCHOR

~~~java
~~~

## org.maplibre.android.style.layers.Property$CIRCLE_PITCH_ALIGNMENT

~~~java
~~~

## org.maplibre.android.style.layers.Property$CIRCLE_PITCH_SCALE

~~~java
~~~

## org.maplibre.android.style.layers.Property$CIRCLE_TRANSLATE_ANCHOR

~~~java
~~~

## org.maplibre.android.style.layers.Property$FILL_EXTRUSION_TRANSLATE_ANCHOR

~~~java
~~~

## org.maplibre.android.style.layers.Property$FILL_TRANSLATE_ANCHOR

~~~java
~~~

## org.maplibre.android.style.layers.Property$HILLSHADE_ILLUMINATION_ANCHOR

~~~java
~~~

## org.maplibre.android.style.layers.Property$HILLSHADE_METHOD

~~~java
~~~

## org.maplibre.android.style.layers.Property$ICON_ANCHOR

~~~java
~~~

## org.maplibre.android.style.layers.Property$ICON_PITCH_ALIGNMENT

~~~java
~~~

## org.maplibre.android.style.layers.Property$ICON_ROTATION_ALIGNMENT

~~~java
~~~

## org.maplibre.android.style.layers.Property$ICON_TEXT_FIT

~~~java
~~~

## org.maplibre.android.style.layers.Property$ICON_TRANSLATE_ANCHOR

~~~java
~~~

## org.maplibre.android.style.layers.Property$LINE_CAP

~~~java
~~~

## org.maplibre.android.style.layers.Property$LINE_JOIN

~~~java
~~~

## org.maplibre.android.style.layers.Property$LINE_TRANSLATE_ANCHOR

~~~java
~~~

## org.maplibre.android.style.layers.Property$RASTER_RESAMPLING

~~~java
~~~

## org.maplibre.android.style.layers.Property$SYMBOL_PLACEMENT

~~~java
~~~

## org.maplibre.android.style.layers.Property$SYMBOL_Z_ORDER

~~~java
~~~

## org.maplibre.android.style.layers.Property$TEXT_ANCHOR

~~~java
~~~

## org.maplibre.android.style.layers.Property$TEXT_JUSTIFY

~~~java
~~~

## org.maplibre.android.style.layers.Property$TEXT_PITCH_ALIGNMENT

~~~java
~~~

## org.maplibre.android.style.layers.Property$TEXT_ROTATION_ALIGNMENT

~~~java
~~~

## org.maplibre.android.style.layers.Property$TEXT_TRANSFORM

~~~java
~~~

## org.maplibre.android.style.layers.Property$TEXT_TRANSLATE_ANCHOR

~~~java
~~~

## org.maplibre.android.style.layers.Property$TEXT_WRITING_MODE

~~~java
~~~

## org.maplibre.android.style.layers.Property$VISIBILITY

~~~java
~~~

## org.maplibre.android.style.layers.PropertyFactory

~~~java
public org.maplibre.android.style.layers.PropertyFactory();
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> visibility(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Boolean> fillAntialias(java.lang.Boolean);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> fillAntialias(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> fillOpacity(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> fillOpacity(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> fillColor(int);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> fillColor(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> fillColor(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> fillOutlineColor(int);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> fillOutlineColor(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> fillOutlineColor(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float[]> fillTranslate(java.lang.Float[]);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> fillTranslate(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> fillTranslateAnchor(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> fillTranslateAnchor(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> fillPattern(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> fillPattern(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> lineOpacity(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> lineOpacity(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> lineColor(int);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> lineColor(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> lineColor(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float[]> lineTranslate(java.lang.Float[]);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> lineTranslate(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> lineTranslateAnchor(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> lineTranslateAnchor(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> lineWidth(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> lineWidth(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> lineGapWidth(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> lineGapWidth(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> lineOffset(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> lineOffset(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> lineBlur(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> lineBlur(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float[]> lineDasharray(java.lang.Float[]);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> lineDasharray(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> linePattern(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> linePattern(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> lineGradient(int);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> lineGradient(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> lineGradient(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> iconOpacity(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> iconOpacity(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> iconColor(int);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> iconColor(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> iconColor(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> iconHaloColor(int);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> iconHaloColor(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> iconHaloColor(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> iconHaloWidth(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> iconHaloWidth(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> iconHaloBlur(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> iconHaloBlur(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float[]> iconTranslate(java.lang.Float[]);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> iconTranslate(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> iconTranslateAnchor(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> iconTranslateAnchor(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> textOpacity(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textOpacity(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> textColor(int);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> textColor(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textColor(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> textHaloColor(int);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> textHaloColor(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textHaloColor(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> textHaloWidth(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textHaloWidth(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> textHaloBlur(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textHaloBlur(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float[]> textTranslate(java.lang.Float[]);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textTranslate(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> textTranslateAnchor(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textTranslateAnchor(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> circleRadius(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> circleRadius(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> circleColor(int);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> circleColor(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> circleColor(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> circleBlur(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> circleBlur(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> circleOpacity(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> circleOpacity(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float[]> circleTranslate(java.lang.Float[]);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> circleTranslate(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> circleTranslateAnchor(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> circleTranslateAnchor(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> circlePitchScale(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> circlePitchScale(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> circlePitchAlignment(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> circlePitchAlignment(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> circleStrokeWidth(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> circleStrokeWidth(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> circleStrokeColor(int);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> circleStrokeColor(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> circleStrokeColor(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> circleStrokeOpacity(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> circleStrokeOpacity(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> heatmapRadius(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> heatmapRadius(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> heatmapWeight(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> heatmapWeight(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> heatmapIntensity(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> heatmapIntensity(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> heatmapColor(int);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> heatmapColor(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> heatmapColor(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> heatmapOpacity(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> heatmapOpacity(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> fillExtrusionOpacity(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> fillExtrusionOpacity(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> fillExtrusionColor(int);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> fillExtrusionColor(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> fillExtrusionColor(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float[]> fillExtrusionTranslate(java.lang.Float[]);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> fillExtrusionTranslate(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> fillExtrusionTranslateAnchor(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> fillExtrusionTranslateAnchor(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> fillExtrusionPattern(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> fillExtrusionPattern(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> fillExtrusionHeight(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> fillExtrusionHeight(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> fillExtrusionBase(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> fillExtrusionBase(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Boolean> fillExtrusionVerticalGradient(java.lang.Boolean);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> fillExtrusionVerticalGradient(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> rasterOpacity(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> rasterOpacity(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> rasterHueRotate(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> rasterHueRotate(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> rasterBrightnessMin(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> rasterBrightnessMin(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> rasterBrightnessMax(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> rasterBrightnessMax(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> rasterSaturation(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> rasterSaturation(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> rasterContrast(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> rasterContrast(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> rasterResampling(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> rasterResampling(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> rasterFadeDuration(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> rasterFadeDuration(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float[]> hillshadeIlluminationDirection(java.lang.Float[]);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> hillshadeIlluminationDirection(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float[]> hillshadeIlluminationAltitude(java.lang.Float[]);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> hillshadeIlluminationAltitude(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> hillshadeIlluminationAnchor(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> hillshadeIlluminationAnchor(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> hillshadeExaggeration(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> hillshadeExaggeration(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String[]> hillshadeShadowColor(java.lang.String[]);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> hillshadeShadowColor(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String[]> hillshadeHighlightColor(java.lang.String[]);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> hillshadeHighlightColor(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> hillshadeAccentColor(int);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> hillshadeAccentColor(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> hillshadeAccentColor(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> hillshadeMethod(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> hillshadeMethod(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> colorReliefOpacity(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> colorReliefOpacity(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> colorReliefColor(int);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> colorReliefColor(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> colorReliefColor(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> backgroundColor(int);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> backgroundColor(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> backgroundColor(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> backgroundPattern(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> backgroundPattern(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> backgroundOpacity(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> backgroundOpacity(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> fillSortKey(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> fillSortKey(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> lineCap(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> lineCap(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> lineJoin(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> lineJoin(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> lineMiterLimit(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> lineMiterLimit(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> lineRoundLimit(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> lineRoundLimit(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> lineSortKey(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> lineSortKey(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> symbolPlacement(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> symbolPlacement(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> symbolSpacing(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> symbolSpacing(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Boolean> symbolAvoidEdges(java.lang.Boolean);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> symbolAvoidEdges(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> symbolSortKey(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> symbolSortKey(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> symbolZOrder(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> symbolZOrder(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Boolean> iconAllowOverlap(java.lang.Boolean);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> iconAllowOverlap(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Boolean> iconIgnorePlacement(java.lang.Boolean);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> iconIgnorePlacement(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Boolean> iconOptional(java.lang.Boolean);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> iconOptional(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> iconRotationAlignment(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> iconRotationAlignment(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> iconSize(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> iconSize(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> iconTextFit(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> iconTextFit(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float[]> iconTextFitPadding(java.lang.Float[]);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> iconTextFitPadding(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> iconImage(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> iconImage(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> iconRotate(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> iconRotate(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> iconPadding(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float[]> iconPadding(java.lang.Float[]);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> iconPadding(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Boolean> iconKeepUpright(java.lang.Boolean);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> iconKeepUpright(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float[]> iconOffset(java.lang.Float[]);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> iconOffset(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> iconAnchor(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> iconAnchor(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> iconPitchAlignment(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> iconPitchAlignment(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> textPitchAlignment(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textPitchAlignment(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> textRotationAlignment(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textRotationAlignment(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> textField(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.types.Formatted> textField(org.maplibre.android.style.types.Formatted);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textField(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String[]> textFont(java.lang.String[]);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textFont(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> textSize(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textSize(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> textMaxWidth(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textMaxWidth(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> textLineHeight(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textLineHeight(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> textLetterSpacing(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textLetterSpacing(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> textJustify(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textJustify(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> textRadialOffset(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textRadialOffset(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String[]> textVariableAnchor(java.lang.String[]);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textVariableAnchor(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Object[]> textVariableAnchorOffset(java.lang.Object[]);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textVariableAnchorOffset(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> textAnchor(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textAnchor(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> textMaxAngle(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textMaxAngle(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String[]> textWritingMode(java.lang.String[]);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textWritingMode(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> textRotate(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textRotate(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> textPadding(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textPadding(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Boolean> textKeepUpright(java.lang.Boolean);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textKeepUpright(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.String> textTransform(java.lang.String);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textTransform(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float[]> textOffset(java.lang.Float[]);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textOffset(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Boolean> textAllowOverlap(java.lang.Boolean);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textAllowOverlap(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Boolean> textIgnorePlacement(java.lang.Boolean);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textIgnorePlacement(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Boolean> textOptional(java.lang.Boolean);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> textOptional(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Boolean> symbolScreenSpace(java.lang.Boolean);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> symbolScreenSpace(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> circleSortKey(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> circleSortKey(org.maplibre.android.style.expressions.Expression);
public static org.maplibre.android.style.layers.PropertyValue<java.lang.Float> fillExtrusionRoundedCornerDistance(java.lang.Float);
public static org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.expressions.Expression> fillExtrusionRoundedCornerDistance(org.maplibre.android.style.expressions.Expression);
~~~

## org.maplibre.android.style.layers.PropertyValue

~~~java
public org.maplibre.android.style.layers.PropertyValue(java.lang.String, T);
public boolean isNull();
public boolean isExpression();
public org.maplibre.android.style.expressions.Expression getExpression();
public boolean isValue();
public T getValue();
public java.lang.Integer getColorInt();
public java.lang.String toString();
public boolean equals(java.lang.Object);
public int hashCode();
~~~

## org.maplibre.android.style.layers.RasterLayer

~~~java
public org.maplibre.android.style.layers.RasterLayer(java.lang.String, java.lang.String);
public void setSourceLayer(java.lang.String);
public org.maplibre.android.style.layers.RasterLayer withSourceLayer(java.lang.String);
public java.lang.String getSourceId();
public org.maplibre.android.style.layers.RasterLayer withProperties(org.maplibre.android.style.layers.PropertyValue<?>...);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getRasterOpacity();
public org.maplibre.android.style.layers.TransitionOptions getRasterOpacityTransition();
public void setRasterOpacityTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getRasterHueRotate();
public org.maplibre.android.style.layers.TransitionOptions getRasterHueRotateTransition();
public void setRasterHueRotateTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getRasterBrightnessMin();
public org.maplibre.android.style.layers.TransitionOptions getRasterBrightnessMinTransition();
public void setRasterBrightnessMinTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getRasterBrightnessMax();
public org.maplibre.android.style.layers.TransitionOptions getRasterBrightnessMaxTransition();
public void setRasterBrightnessMaxTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getRasterSaturation();
public org.maplibre.android.style.layers.TransitionOptions getRasterSaturationTransition();
public void setRasterSaturationTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getRasterContrast();
public org.maplibre.android.style.layers.TransitionOptions getRasterContrastTransition();
public void setRasterContrastTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getRasterResampling();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getRasterFadeDuration();
~~~

## org.maplibre.android.style.layers.SymbolLayer

~~~java
public org.maplibre.android.style.layers.SymbolLayer(java.lang.String, java.lang.String);
public void setSourceLayer(java.lang.String);
public org.maplibre.android.style.layers.SymbolLayer withSourceLayer(java.lang.String);
public java.lang.String getSourceId();
public java.lang.String getSourceLayer();
public void setFilter(org.maplibre.android.style.expressions.Expression);
public org.maplibre.android.style.layers.SymbolLayer withFilter(org.maplibre.android.style.expressions.Expression);
public org.maplibre.android.style.expressions.Expression getFilter();
public org.maplibre.android.style.layers.SymbolLayer withProperties(org.maplibre.android.style.layers.PropertyValue<?>...);
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getSymbolPlacement();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getSymbolSpacing();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Boolean> getSymbolAvoidEdges();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getSymbolSortKey();
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getSymbolZOrder();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Boolean> getIconAllowOverlap();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Boolean> getIconIgnorePlacement();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Boolean> getIconOptional();
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getIconRotationAlignment();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getIconSize();
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getIconTextFit();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float[]> getIconTextFitPadding();
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getIconImage();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getIconRotate();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float[]> getIconPadding();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Boolean> getIconKeepUpright();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float[]> getIconOffset();
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getIconAnchor();
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getIconPitchAlignment();
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getTextPitchAlignment();
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getTextRotationAlignment();
public org.maplibre.android.style.layers.PropertyValue<org.maplibre.android.style.types.Formatted> getTextField();
public org.maplibre.android.style.layers.PropertyValue<java.lang.String[]> getTextFont();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getTextSize();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getTextMaxWidth();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getTextLineHeight();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getTextLetterSpacing();
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getTextJustify();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getTextRadialOffset();
public org.maplibre.android.style.layers.PropertyValue<java.lang.String[]> getTextVariableAnchor();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Object[]> getTextVariableAnchorOffset();
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getTextAnchor();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getTextMaxAngle();
public org.maplibre.android.style.layers.PropertyValue<java.lang.String[]> getTextWritingMode();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getTextRotate();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getTextPadding();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Boolean> getTextKeepUpright();
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getTextTransform();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float[]> getTextOffset();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Boolean> getTextAllowOverlap();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Boolean> getTextIgnorePlacement();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Boolean> getTextOptional();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Boolean> getSymbolScreenSpace();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getIconOpacity();
public org.maplibre.android.style.layers.TransitionOptions getIconOpacityTransition();
public void setIconOpacityTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getIconColor();
public int getIconColorAsInt();
public org.maplibre.android.style.layers.TransitionOptions getIconColorTransition();
public void setIconColorTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getIconHaloColor();
public int getIconHaloColorAsInt();
public org.maplibre.android.style.layers.TransitionOptions getIconHaloColorTransition();
public void setIconHaloColorTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getIconHaloWidth();
public org.maplibre.android.style.layers.TransitionOptions getIconHaloWidthTransition();
public void setIconHaloWidthTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getIconHaloBlur();
public org.maplibre.android.style.layers.TransitionOptions getIconHaloBlurTransition();
public void setIconHaloBlurTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float[]> getIconTranslate();
public org.maplibre.android.style.layers.TransitionOptions getIconTranslateTransition();
public void setIconTranslateTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getIconTranslateAnchor();
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getTextOpacity();
public org.maplibre.android.style.layers.TransitionOptions getTextOpacityTransition();
public void setTextOpacityTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getTextColor();
public int getTextColorAsInt();
public org.maplibre.android.style.layers.TransitionOptions getTextColorTransition();
public void setTextColorTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getTextHaloColor();
public int getTextHaloColorAsInt();
public org.maplibre.android.style.layers.TransitionOptions getTextHaloColorTransition();
public void setTextHaloColorTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getTextHaloWidth();
public org.maplibre.android.style.layers.TransitionOptions getTextHaloWidthTransition();
public void setTextHaloWidthTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float> getTextHaloBlur();
public org.maplibre.android.style.layers.TransitionOptions getTextHaloBlurTransition();
public void setTextHaloBlurTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.Float[]> getTextTranslate();
public org.maplibre.android.style.layers.TransitionOptions getTextTranslateTransition();
public void setTextTranslateTransition(org.maplibre.android.style.layers.TransitionOptions);
public org.maplibre.android.style.layers.PropertyValue<java.lang.String> getTextTranslateAnchor();
~~~

## org.maplibre.android.style.layers.TransitionOptions

~~~java
public org.maplibre.android.style.layers.TransitionOptions(long, long);
public org.maplibre.android.style.layers.TransitionOptions(long, long, boolean);
public static org.maplibre.android.style.layers.TransitionOptions fromTransitionOptions(long, long);
public long getDuration();
public long getDelay();
public boolean isEnablePlacementTransitions();
public boolean equals(java.lang.Object);
public int hashCode();
public java.lang.String toString();
~~~

## org.maplibre.android.style.light.Light

~~~java
public void setAnchor(java.lang.String);
public java.lang.String getAnchor();
public void setPosition(org.maplibre.android.style.light.Position);
public org.maplibre.android.style.light.Position getPosition();
public org.maplibre.android.style.layers.TransitionOptions getPositionTransition();
public void setPositionTransition(org.maplibre.android.style.layers.TransitionOptions);
public void setColor(int);
public void setColor(java.lang.String);
public java.lang.String getColor();
public org.maplibre.android.style.layers.TransitionOptions getColorTransition();
public void setColorTransition(org.maplibre.android.style.layers.TransitionOptions);
public void setIntensity(float);
public float getIntensity();
public org.maplibre.android.style.layers.TransitionOptions getIntensityTransition();
public void setIntensityTransition(org.maplibre.android.style.layers.TransitionOptions);
~~~

## org.maplibre.android.style.light.Position

~~~java
public org.maplibre.android.style.light.Position(float, float, float);
public static org.maplibre.android.style.light.Position fromPosition(float, float, float);
public boolean equals(java.lang.Object);
public int hashCode();
public java.lang.String toString();
~~~

## org.maplibre.android.style.sources.CannotAddSourceException

~~~java
public org.maplibre.android.style.sources.CannotAddSourceException(java.lang.String);
~~~

## org.maplibre.android.style.sources.CustomGeometrySource

~~~java
public org.maplibre.android.style.sources.CustomGeometrySource(java.lang.String, org.maplibre.android.style.sources.CustomGeometrySourceOptions, org.maplibre.android.style.sources.GeometryTileProvider);
public org.maplibre.android.style.sources.CustomGeometrySource(java.lang.String, org.maplibre.android.style.sources.GeometryTileProvider);
public final void invalidateRegion(org.maplibre.android.geometry.LatLngBounds);
public final void invalidateTile(int, int, int);
public final void setTileData(int, int, int, org.maplibre.geojson.FeatureCollection);
public final java.util.List<org.maplibre.geojson.Feature> querySourceFeatures(org.maplibre.android.style.expressions.Expression);
public static final java.util.concurrent.atomic.AtomicInteger access$getPoolCount$cp();
public static final void access$setTileData(org.maplibre.android.style.sources.CustomGeometrySource, org.maplibre.android.style.sources.CustomGeometrySource$TileID, org.maplibre.geojson.FeatureCollection);
public static final java.util.concurrent.ThreadPoolExecutor access$getExecutor$p(org.maplibre.android.style.sources.CustomGeometrySource);
~~~

## org.maplibre.android.style.sources.CustomGeometrySource$Companion

~~~java
public org.maplibre.android.style.sources.CustomGeometrySource$Companion(kotlin.jvm.internal.DefaultConstructorMarker);
~~~

## org.maplibre.android.style.sources.CustomGeometrySource$GeometryTileRequest

~~~java
public org.maplibre.android.style.sources.CustomGeometrySource$GeometryTileRequest(org.maplibre.android.style.sources.CustomGeometrySource$TileID, org.maplibre.android.style.sources.GeometryTileProvider, java.util.Map<org.maplibre.android.style.sources.CustomGeometrySource$TileID, org.maplibre.android.style.sources.CustomGeometrySource$GeometryTileRequest>, java.util.Map<org.maplibre.android.style.sources.CustomGeometrySource$TileID, java.util.concurrent.atomic.AtomicBoolean>, org.maplibre.android.style.sources.CustomGeometrySource, java.util.concurrent.atomic.AtomicBoolean);
public void run();
public boolean equals(java.lang.Object);
~~~

## org.maplibre.android.style.sources.CustomGeometrySource$TileID

~~~java
public org.maplibre.android.style.sources.CustomGeometrySource$TileID(int, int, int);
public final int getZ();
public final void setZ(int);
public final int getX();
public final void setX(int);
public final int getY();
public final void setY(int);
public int hashCode();
public boolean equals(java.lang.Object);
~~~

## org.maplibre.android.style.sources.CustomGeometrySourceOptions

~~~java
public org.maplibre.android.style.sources.CustomGeometrySourceOptions();
public final org.maplibre.android.style.sources.CustomGeometrySourceOptions withWrap(boolean);
public final org.maplibre.android.style.sources.CustomGeometrySourceOptions withClip(boolean);
public final org.maplibre.android.style.sources.CustomGeometrySourceOptions withMinZoom(int);
public final org.maplibre.android.style.sources.CustomGeometrySourceOptions withMaxZoom(int);
public final org.maplibre.android.style.sources.CustomGeometrySourceOptions withBuffer(int);
public final org.maplibre.android.style.sources.CustomGeometrySourceOptions withTolerance(float);
public int getSize();
public final int size();
public java.lang.Object get(java.lang.String);
public final java.lang.Object get(java.lang.Object);
public boolean containsKey(java.lang.String);
public final boolean containsKey(java.lang.Object);
public java.lang.Object remove(java.lang.String);
public final java.lang.Object remove(java.lang.Object);
public boolean remove(java.lang.String, java.lang.Object);
public final boolean remove(java.lang.Object, java.lang.Object);
public java.util.Collection<java.lang.Object> getValues();
public final java.util.Collection<java.lang.Object> values();
public java.lang.Object getOrDefault(java.lang.String, java.lang.Object);
public final java.lang.Object getOrDefault(java.lang.Object, java.lang.Object);
public java.util.Set<java.lang.String> getKeys();
public final java.util.Set<java.lang.String> keySet();
public java.util.Set<java.util.Map$Entry<java.lang.String, java.lang.Object>> getEntries();
public final java.util.Set<java.util.Map$Entry<java.lang.String, java.lang.Object>> entrySet();
~~~

## org.maplibre.android.style.sources.CustomVectorSource

~~~java
public org.maplibre.android.style.sources.CustomVectorSource(java.lang.String, org.maplibre.android.style.sources.CustomVectorTileProvider, kotlinx.coroutines.CoroutineScope, int, int);
public org.maplibre.android.style.sources.CustomVectorSource(java.lang.String, org.maplibre.android.style.sources.CustomVectorTileProvider, kotlinx.coroutines.CoroutineScope, int, int, int, kotlin.jvm.internal.DefaultConstructorMarker);
public final void setTileData(int, int, int, org.maplibre.android.style.sources.TileData);
public final void invalidateTile(int, int, int);
public static final org.maplibre.android.style.sources.CustomVectorTileProvider access$getProvider$p(org.maplibre.android.style.sources.CustomVectorSource);
public static final void access$nativeSetTileData(org.maplibre.android.style.sources.CustomVectorSource, int, int, int, byte[], int);
public static final void access$nativeSetTileError(org.maplibre.android.style.sources.CustomVectorSource, int, int, int, java.lang.String);
public static final java.util.concurrent.ConcurrentHashMap access$getActiveJobs$p(org.maplibre.android.style.sources.CustomVectorSource);
~~~

## org.maplibre.android.style.sources.CustomVectorSource$TileID

~~~java
public org.maplibre.android.style.sources.CustomVectorSource$TileID(int, int, int);
public final int getZ();
public final int getX();
public final int getY();
public final int component1();
public final int component2();
public final int component3();
public final org.maplibre.android.style.sources.CustomVectorSource$TileID copy(int, int, int);
public java.lang.String toString();
public int hashCode();
public boolean equals(java.lang.Object);
~~~

## org.maplibre.android.style.sources.CustomVectorTileProvider

~~~java
public abstract java.lang.Object fetchTile(int, int, int, kotlin.coroutines.Continuation<? super org.maplibre.android.style.sources.TileData>);
~~~

## org.maplibre.android.style.sources.GeoJsonOptions

~~~java
public org.maplibre.android.style.sources.GeoJsonOptions();
public final org.maplibre.android.style.sources.GeoJsonOptions withMinZoom(int);
public final org.maplibre.android.style.sources.GeoJsonOptions withMaxZoom(int);
public final org.maplibre.android.style.sources.GeoJsonOptions withBuffer(int);
public final org.maplibre.android.style.sources.GeoJsonOptions withLineMetrics(boolean);
public final org.maplibre.android.style.sources.GeoJsonOptions withTolerance(float);
public final org.maplibre.android.style.sources.GeoJsonOptions withCluster(boolean);
public final org.maplibre.android.style.sources.GeoJsonOptions withClusterMaxZoom(int);
public final org.maplibre.android.style.sources.GeoJsonOptions withClusterRadius(int);
public final org.maplibre.android.style.sources.GeoJsonOptions withClusterMinPoints(int);
public final org.maplibre.android.style.sources.GeoJsonOptions withClusterProperty(java.lang.String, org.maplibre.android.style.expressions.Expression, org.maplibre.android.style.expressions.Expression);
public final org.maplibre.android.style.sources.GeoJsonOptions withSynchronousUpdate(boolean);
public int getSize();
public final int size();
public java.lang.Object get(java.lang.String);
public final java.lang.Object get(java.lang.Object);
public boolean containsKey(java.lang.String);
public final boolean containsKey(java.lang.Object);
public java.lang.Object remove(java.lang.String);
public final java.lang.Object remove(java.lang.Object);
public boolean remove(java.lang.String, java.lang.Object);
public final boolean remove(java.lang.Object, java.lang.Object);
public java.util.Collection<java.lang.Object> getValues();
public final java.util.Collection<java.lang.Object> values();
public java.lang.Object getOrDefault(java.lang.String, java.lang.Object);
public final java.lang.Object getOrDefault(java.lang.Object, java.lang.Object);
public java.util.Set<java.lang.String> getKeys();
public final java.util.Set<java.lang.String> keySet();
public java.util.Set<java.util.Map$Entry<java.lang.String, java.lang.Object>> getEntries();
public final java.util.Set<java.util.Map$Entry<java.lang.String, java.lang.Object>> entrySet();
~~~

## org.maplibre.android.style.sources.GeoJsonSource

~~~java
public org.maplibre.android.style.sources.GeoJsonSource(long);
public org.maplibre.android.style.sources.GeoJsonSource(java.lang.String);
public org.maplibre.android.style.sources.GeoJsonSource(java.lang.String, org.maplibre.android.style.sources.GeoJsonOptions);
public org.maplibre.android.style.sources.GeoJsonSource(java.lang.String, java.lang.String);
public org.maplibre.android.style.sources.GeoJsonSource(java.lang.String, java.lang.String, org.maplibre.android.style.sources.GeoJsonOptions);
public org.maplibre.android.style.sources.GeoJsonSource(java.lang.String, java.net.URL);
public org.maplibre.android.style.sources.GeoJsonSource(java.lang.String, java.net.URL, org.maplibre.android.style.sources.GeoJsonOptions);
public org.maplibre.android.style.sources.GeoJsonSource(java.lang.String, java.net.URI);
public org.maplibre.android.style.sources.GeoJsonSource(java.lang.String, java.net.URI, org.maplibre.android.style.sources.GeoJsonOptions);
public org.maplibre.android.style.sources.GeoJsonSource(java.lang.String, org.maplibre.geojson.FeatureCollection);
public org.maplibre.android.style.sources.GeoJsonSource(java.lang.String, org.maplibre.geojson.FeatureCollection, org.maplibre.android.style.sources.GeoJsonOptions);
public org.maplibre.android.style.sources.GeoJsonSource(java.lang.String, org.maplibre.geojson.Feature);
public org.maplibre.android.style.sources.GeoJsonSource(java.lang.String, org.maplibre.geojson.Feature, org.maplibre.android.style.sources.GeoJsonOptions);
public org.maplibre.android.style.sources.GeoJsonSource(java.lang.String, org.maplibre.geojson.Geometry);
public org.maplibre.android.style.sources.GeoJsonSource(java.lang.String, org.maplibre.geojson.Geometry, org.maplibre.android.style.sources.GeoJsonOptions);
public final void setGeoJson(org.maplibre.geojson.Feature);
public final void setGeoJson(org.maplibre.geojson.Geometry);
public final void setGeoJson(org.maplibre.geojson.FeatureCollection);
public final void setGeoJson(java.lang.String);
public final void setUrl(java.net.URL);
public final void setUri(java.net.URI);
public final void setUri(java.lang.String);
public final java.lang.String getUrl();
public final void setUrl(java.lang.String);
public final java.lang.String getUri();
public final boolean setFeatureState(java.lang.String, com.google.gson.JsonObject);
public final com.google.gson.JsonObject getFeatureState(java.lang.String);
public final boolean removeFeatureState(java.lang.String, java.lang.String);
public final boolean removeFeatureState(java.lang.String);
public final boolean resetFeatureStates();
public final java.util.List<org.maplibre.geojson.Feature> querySourceFeatures(org.maplibre.android.style.expressions.Expression);
public final org.maplibre.geojson.FeatureCollection getClusterChildren(org.maplibre.geojson.Feature);
public final org.maplibre.geojson.FeatureCollection getClusterLeaves(org.maplibre.geojson.Feature, long, long);
public final int getClusterExpansionZoom(org.maplibre.geojson.Feature);
public final void setOverrideSynchronousUpdate(boolean);
~~~

## org.maplibre.android.style.sources.GeometryTileProvider

~~~java
public abstract org.maplibre.geojson.FeatureCollection getFeaturesForBounds(org.maplibre.android.geometry.LatLngBounds, int);
~~~

## org.maplibre.android.style.sources.ImageSource

~~~java
public org.maplibre.android.style.sources.ImageSource(long);
public org.maplibre.android.style.sources.ImageSource(java.lang.String, org.maplibre.android.geometry.LatLngQuad, java.net.URL);
public org.maplibre.android.style.sources.ImageSource(java.lang.String, org.maplibre.android.geometry.LatLngQuad, java.net.URI);
public org.maplibre.android.style.sources.ImageSource(java.lang.String, org.maplibre.android.geometry.LatLngQuad, android.graphics.Bitmap);
public org.maplibre.android.style.sources.ImageSource(java.lang.String, org.maplibre.android.geometry.LatLngQuad, int);
public final void setUrl(java.net.URL);
public final void setUrl(java.lang.String);
public final void setUri(java.net.URI);
public final void setUri(java.lang.String);
public final void setImage(android.graphics.Bitmap);
public final void setImage(int) throws java.lang.IllegalArgumentException;
public final java.lang.String getUrl();
public final java.lang.String getUri();
public final void setCoordinates(org.maplibre.android.geometry.LatLngQuad);
~~~

## org.maplibre.android.style.sources.RasterDemSource

~~~java
public org.maplibre.android.style.sources.RasterDemSource(long);
public org.maplibre.android.style.sources.RasterDemSource(java.lang.String, java.net.URL);
public org.maplibre.android.style.sources.RasterDemSource(java.lang.String, java.net.URI);
public org.maplibre.android.style.sources.RasterDemSource(java.lang.String, java.lang.String);
public org.maplibre.android.style.sources.RasterDemSource(java.lang.String, java.lang.String, int);
public org.maplibre.android.style.sources.RasterDemSource(java.lang.String, org.maplibre.android.style.sources.TileSet);
public org.maplibre.android.style.sources.RasterDemSource(java.lang.String, org.maplibre.android.style.sources.TileSet, int);
public final java.lang.String getUrl();
public final java.lang.String getUri();
~~~

## org.maplibre.android.style.sources.RasterDemSource$Companion

~~~java
public org.maplibre.android.style.sources.RasterDemSource$Companion(kotlin.jvm.internal.DefaultConstructorMarker);
~~~

## org.maplibre.android.style.sources.RasterSource

~~~java
public org.maplibre.android.style.sources.RasterSource(long);
public org.maplibre.android.style.sources.RasterSource(java.lang.String, java.net.URL);
public org.maplibre.android.style.sources.RasterSource(java.lang.String, java.net.URI);
public org.maplibre.android.style.sources.RasterSource(java.lang.String, java.lang.String);
public org.maplibre.android.style.sources.RasterSource(java.lang.String, java.lang.String, int);
public org.maplibre.android.style.sources.RasterSource(java.lang.String, org.maplibre.android.style.sources.TileSet);
public org.maplibre.android.style.sources.RasterSource(java.lang.String, org.maplibre.android.style.sources.TileSet, int);
public final java.lang.String getUrl();
public final java.lang.String getUri();
~~~

## org.maplibre.android.style.sources.RasterSource$Companion

~~~java
public org.maplibre.android.style.sources.RasterSource$Companion(kotlin.jvm.internal.DefaultConstructorMarker);
~~~

## org.maplibre.android.style.sources.Source

~~~java
public org.maplibre.android.style.sources.Source();
public java.lang.String getId();
public java.lang.String getAttribution();
public java.lang.Integer getPrefetchZoomDelta();
public void setPrefetchZoomDelta(java.lang.Integer);
public void setMaxOverscaleFactorForParentTiles(java.lang.Integer);
public java.lang.Integer getMaxOverscaleFactorForParentTiles();
public java.lang.Boolean isVolatile();
public void setVolatile(java.lang.Boolean);
public void setMinimumTileUpdateInterval(java.lang.Long);
public java.lang.Long getMinimumTileUpdateInterval();
public long getNativePtr();
public void setDetached();
~~~

## org.maplibre.android.style.sources.TileData

~~~java
public final int getFormatId$MapLibreAndroid();
public final byte[] getBytes$MapLibreAndroid();
public org.maplibre.android.style.sources.TileData(kotlin.jvm.internal.DefaultConstructorMarker);
~~~

## org.maplibre.android.style.sources.TileData$Companion

~~~java
public org.maplibre.android.style.sources.TileData$Companion(kotlin.jvm.internal.DefaultConstructorMarker);
~~~

## org.maplibre.android.style.sources.TileData$Mvt

~~~java
public org.maplibre.android.style.sources.TileData$Mvt(byte[]);
public final byte[] getData();
~~~

## org.maplibre.android.style.sources.TileSet

~~~java
public org.maplibre.android.style.sources.TileSet(java.lang.String, java.lang.String...);
public final java.lang.String getTilejson();
public final java.lang.String getName();
public final void setName(java.lang.String);
public final java.lang.String getDescription();
public final void setDescription(java.lang.String);
public final java.lang.String getVersion();
public final void setVersion(java.lang.String);
public final java.lang.String getAttribution();
public final void setAttribution(java.lang.String);
public final java.lang.String getTemplate();
public final void setTemplate(java.lang.String);
public final java.lang.String getLegend();
public final void setLegend(java.lang.String);
public final java.lang.String getScheme();
public final void setScheme(java.lang.String);
public final java.lang.String[] getTiles();
public final java.lang.String[] getGrids();
public final java.lang.String[] getData();
public final java.lang.Float[] getBounds();
public final java.lang.Float[] getCenter();
public final java.lang.String getEncoding();
public final void setEncoding(java.lang.String);
public final void setGrids(java.lang.String...);
public final void setData(java.lang.String...);
public final float getMinZoom();
public final void setMinZoom(float);
public final float getMaxZoom();
public final void setMaxZoom(float);
public final void setBounds(float...);
public final void setBounds(float, float, float, float);
public final void setBounds(java.lang.Float[]);
public final void setBounds(org.maplibre.android.geometry.LatLngBounds);
public final void setCenter(float...);
public final void setCenter(org.maplibre.android.geometry.LatLng);
public final java.util.Map<java.lang.String, java.lang.Object> toValueObject();
~~~

## org.maplibre.android.style.sources.UnknownSource

~~~java
public org.maplibre.android.style.sources.UnknownSource(long);
~~~

## org.maplibre.android.style.sources.VectorSource

~~~java
public org.maplibre.android.style.sources.VectorSource(long);
public org.maplibre.android.style.sources.VectorSource(java.lang.String, java.net.URL);
public org.maplibre.android.style.sources.VectorSource(java.lang.String, android.net.Uri);
public org.maplibre.android.style.sources.VectorSource(java.lang.String, java.lang.String);
public org.maplibre.android.style.sources.VectorSource(java.lang.String, org.maplibre.android.style.sources.TileSet);
public final boolean setFeatureState(java.lang.String, java.lang.String, com.google.gson.JsonObject);
public final com.google.gson.JsonObject getFeatureState(java.lang.String, java.lang.String);
public final boolean removeFeatureState(java.lang.String, java.lang.String, java.lang.String);
public final boolean removeFeatureState(java.lang.String, java.lang.String);
public final boolean resetFeatureStates(java.lang.String);
public final java.util.List<org.maplibre.geojson.Feature> querySourceFeatures(java.lang.String[], org.maplibre.android.style.expressions.Expression);
public final java.lang.String getUrl();
public final java.lang.String getUri();
~~~

## org.maplibre.android.style.types.Formatted

~~~java
public org.maplibre.android.style.types.Formatted(org.maplibre.android.style.types.FormattedSection...);
public final org.maplibre.android.style.types.FormattedSection[] getFormattedSections();
public final java.lang.Object[] toArray();
public boolean equals(java.lang.Object);
public int hashCode();
public java.lang.String toString();
~~~

## org.maplibre.android.style.types.FormattedSection

~~~java
public org.maplibre.android.style.types.FormattedSection(java.lang.String);
public org.maplibre.android.style.types.FormattedSection(java.lang.String, java.lang.Number, java.lang.String[], java.lang.String);
public org.maplibre.android.style.types.FormattedSection(java.lang.String, java.lang.Number, java.lang.String[]);
public org.maplibre.android.style.types.FormattedSection(java.lang.String, java.lang.Number);
public org.maplibre.android.style.types.FormattedSection(java.lang.String, java.lang.String[]);
public java.lang.String getText();
public java.lang.Number getFontScale();
public java.lang.String[] getFontStack();
public java.lang.String getTextColor();
public void setFontScale(java.lang.Number);
public void setFontStack(java.lang.String[]);
public void setTextColor(java.lang.String);
public void setTextColor(int);
public boolean equals(java.lang.Object);
public int hashCode();
public java.lang.String toString();
~~~
