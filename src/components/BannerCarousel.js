



function BannerCarousel() {
  return (
    <div id="bannerCarousel" className="  carousel slide  my-5  " data-bs-ride="carousel">
      <div className="carousel-indicators ">
        <button type="button" data-bs-target="#bannerCarousel" data-bs-slide-to="0" className="active"></button>
        <button type="button" data-bs-target="#bannerCarousel" data-bs-slide-to="1"></button>
      </div>

      <div className="carousel-inner ">
        <div className="carousel-item active">
          <img
            src="https://images-static.nykaa.com/uploads/9e6fc70c-1ba9-4b31-a761-39a5d44ddeb1.jpg?tr=w-1200,cm-pad_resize"
            className="d-block w-100"
            alt="Slide 1"
          />
        </div>
        <div className="carousel-item">
          <img
            src="https://rukminim1.flixcart.com/fk-p-flap/1620/270/image/74f0ad81e44e6e6f.jpg?q=80"
            className="d-block w-100"
            alt="Slide 2"
          />
        </div>
        
      </div>

      <button className="carousel-control-prev" type="button" data-bs-target="#bannerCarousel" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#bannerCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
      </button>
    </div>
  );
}

export default BannerCarousel;