import ServicesCard from '@/components/ServicesCard/ServicesCard'
import './Services.css'

export default function Services() {
    return (
        <section id="services" className="services-section">
            <h2 className="section-heading">What I Offer</h2>

            <div className="services-container">
                <h3 className="section-description">
                    Built for local restaurants and small businesses. No templates you have to figure out yourself. I build it, explain it, and keep it running.
                </h3>

                <div className="services-grid">

                    {/* Services and Details */}
                    <ServicesCard serviceTitle='Restaurant & Small-Business Websites' serviceDescription="A clean, mobile-friendly site with your menu, hours, location, and photos, so customers can find you and call or order fast." serviceDetails={["Mobile-friendly design", "Menu, hours & map", "Click-to-call & online ordering links", "Domain & hosting setup"]} />


                    <ServicesCard serviceTitle='Sales Dashboards' serviceDescription="I turn the sales exports from your POS into a Power BI dashboard that shows what's selling, when you're busiest, and how you're trending." serviceDetails={["Best & worst sellers", "Busy days & hours", "Week-over-week trends", "Data cleanup included"]} />

                    <ServicesCard serviceTitle='Updates & Support' serviceDescription="Menu changed? New hours for the holidays? I keep your site current so you can stay focused on running the business." serviceDetails={["Menu & price updates", "Holiday hours", "Small fixes & tweaks", "Local and easy to reach"]} />
                </div>

                <div className='services-cta'>
                    <a href={'#contact'}>
                        Get a Free Quote
                    </a>
                </div>

            </div>
        </section>
    )
}