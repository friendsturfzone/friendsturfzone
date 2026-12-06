import React from 'react'

const Map = () => {
    return (
        <>
            <section className='map'>
                <div className="container">
                    <h2 className='primary-heading map__heading'>Our Location</h2>
                    <div className="map__content">
                        <div className='map__skyturf'>
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d233846.9533609061!2d90.81062448671874!3d23.681012499999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x375473003d97f9cf%3A0x9cb6cae9916bffc!2z4Kau4KeB4Kaw4Ka-4Kam4Kao4KaX4KawIOCmleCngeCmruCmv-CmsuCnjeCmsuCmviDgpqzgpr7gppbgprAg4Kao4KaX4Kaw!5e0!3m2!1sen!2sbd!4v1796561540534!5m2!1sen!2sbd"
                                width="100%"
                                height="400"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className='map__map'
                            ></iframe>
                            <h3 className='our-turfs__turf-name'>Friends Turf Zone</h3>
                            <p className='our-turfs__turf-text'>Premier Football Experience in Muradnagar</p>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}

export default Map