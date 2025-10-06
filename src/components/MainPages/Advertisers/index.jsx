import "./index.css"
const AdvertiserIndex = ({ advertisers }) => {
  return (
    <div>
      <h2 className="fw-semibold mb-4 text-light">My Advertisers</h2>

      <div className="d-flex flex-column gap-3">
        {advertisers.map((adv, index) => (
          <div
            key={index}
            className="d-flex align-items-center justify-content-between bg-light rounded-4 p-4 shadow-primary position-relative overflow-hidden border-primary"
          >
            {/* Background accent */}
            <div className="position-absolute top-0 start-0 h-100 bg-gradient-primary" style={{ width: "4px" }}></div>

            {/* Left Section - Logo */}
            <div className="d-flex align-items-center col-3 ps-3">
              <div className="position-relative">
                <img
                  src={adv.logo ? adv.logo : `https://www.placehold.co/70x70/000/FFF?text=${encodeURIComponent(adv.name)}`}
                  alt={adv.name}
                  className="rounded-circle border border-primary me-3 shadow-sm"
                  style={{
                    width: "70px",
                    height: "70px",
                    objectFit: "cover"
                  }}
                />
                <div
                  className={`position-absolute bottom-0 end-0 rounded-circle border border-light ${adv.status === "Active" ? "bg-primary-light" :
                      adv.status === "Pending" ? "bg-coral" : "bg-secondary"
                    }`}
                  style={{ width: "16px", height: "16px" }}
                ></div>
              </div>
              <div>
                <h6 className="mb-1 text-dark fw-bold">{adv.name}</h6>
                <small className="text-secondary opacity-75">{adv.industry}</small>
              </div>
            </div>

            {/* Middle Section - Attributes */}
            <div className="col-6 d-flex flex-wrap small text-light px-4">
              <div className="col-6 mb-2 d-flex align-items-center">
                <i className="ri-wallet-line text-primary-light me-2"></i>
                <div>
                  <strong className="text-primary-custom">Budget:</strong>
                  <br />
                  <span className="text-light">{adv.budget}</span>
                </div>
              </div>
              <div className="col-6 mb-2 d-flex align-items-center">
                <i className="ri-mail-line text-primary-light me-2"></i>
                <div>
                  <strong className="text-primary-custom">Email:</strong>
                  <br />
                  <span className="text-light">{adv.email}</span>
                </div>
              </div>
              <div className="col-6 mb-2 d-flex align-items-center">
                <i className="ri-flag-line text-primary-light me-2"></i>
                <div>
                  <strong className="text-primary-custom">Country:</strong>
                  <br />
                  <span className="text-light">{adv.country}</span>
                </div>
              </div>
              <div className="col-6 mb-2 d-flex align-items-center">
                <i className="ri-pulse-line text-primary-light me-2"></i>
                <div>
                  <strong className="text-primary-custom">Status:</strong>
                  <br />
                  <span
                    className={`badge px-2 py-1 ${adv.status === "Active" ? "bg-primary text-light" :
                        adv.status === "Pending" ? "bg-coral text-light" :
                          "bg-secondary text-light"
                      }`}
                    style={{ fontSize: "0.7rem", borderRadius: "12px" }}
                  >
                    {adv.status}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Section - Actions */}
            <div className="col-3 d-flex flex-column align-items-end gap-2">
              <button className="btn btn-primary d-flex align-items-center gap-2 bg-gradient-primary border-0">
                <i className="ri-eye-line"></i>
                View Details
              </button>

              <div className="d-flex gap-2">
                <button className="btn bg-primary-20 border-primary text-primary-light">
                  <i className="ri-mail-line"></i>
                </button>
                <button className="btn bg-coral-20 border-coral text-coral">
                  <i className="ri-global-line"></i>
                </button>
                <button className="btn bg-primary-light-20 border-primary-light text-primary-light">
                  <i className="ri-more-2-fill"></i>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

  );
};

export default AdvertiserIndex;
