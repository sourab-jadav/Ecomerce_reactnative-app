/**
 * Responsive Web Design
 * 
 * - Web pages are viewed in different devices like desktops, tablets, tv, phones  etc.
 * 
 * - it ensures that users have a seamless experience regardless of the device size and resolution
 * 
 * - core principles
 *  - fluid grids, flexible images and media queries 
 * 
 * advantages of rwd
 * 1.consistent and accessible design across all devices.(better UE)
 * 2.search engine favors mobile-friendly devices(Improved SEO)
 * 3.One design for all devices reduces the devlopment and maintence cost(Cost Efficiency)
 * 
 * Viewport
 * 
 * - it is the visible area of a web page on a devices's screen.
 * 
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    width=device-width : it sets the viewport width to match the device's screen size
    initial-scale=1.0 : it will set the initital zoom level to 1.0, hence no zoom is applied when the page first loads.

    It avoids the need for horizontal scrolling or zomming out to view the content 

    It will also makes sure that the content is neither too small or too large to fit the screen
    1.Avoid large fixed width elements
    2.Avoid content relient on specific viewport widths
    3.Use CSS Media Queries for responsive styling

    Media Queries
    - it is a tool for creating RWD
    - it will help us to apply different styles on the elements of the device or viewport 
        -width
        -height
        -resolution
        -orientation
    - it uses @media rule to include a block of css properties based on certain conditions 
    @media media-type and (condition){
        apply CSS styling
    }
    media-type(value of media-type can be (all,print,screen,speech))

    conditions (min-width,max-width,min-height,max-height,orientation(portrait or landscape),resolution)
    if you want to maximize the advantages provided by media query then you can use it with flex box or grid layouts


    Responsive Images

    - Images are required to be flexible and adapt to different screen sizes and resolutions but at the same time 
    must maintain the quality as well.
    - it must also take care that it do not negatively impact the page load time or layout

    1. We can use CSS to make it responsive 
    2.Using <PIcutre> element
        -bcz it provides more control over image selection based on different criteria's like 
        screen size, format supprot etc
    3. We must ensure that image is accessible to all the users, including those with visual 
    impairments 



    Responsive Typography
    -Use relative units(em and rem) instead of fixed units
    - adjust font size and styles based on screen size using media queries 
    3.use units like vw or vh for scalable text.
    4 use proper line height and spacing to maintain readability and visual harmony as text size changes
    5. use variable fonts which can adapt seamlessly across screen sies
    6.use proper cntrast for readabilyt
 */