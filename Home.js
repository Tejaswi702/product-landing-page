function Home(){
function handleClick(){
    alert("Add to Cart")
}
    return(
        <section id="Home" >
            <div class="imgside">
        <div class="pro">
    <h1>Prosmash </h1>
    <h1>Batminton Kit</h1>
    <h3>Play Smart Play Hard</h3>
    <p class="rupee">
        <del >₹4000</del>&emsp;
        <span>3500</span>
        </p>

    <p  class="shipping">Free Shipping</p>
     <p class="shipping">1-Year Warranty</p>
     <button  class="buy" onClick={handleClick}>Buy Now</button>
    </div>
    <img  class="imgkit" src="/main-image.png" alt=""/>
    </div>
    </section>
    );
}
export default Home;