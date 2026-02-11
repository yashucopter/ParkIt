const ContactUs = () => {
  return (
    <section className="c-pri text-white py-20">
      <div className="max-w-7xl mx-auto px-5 text-center">

        <h2 className="text-4xl font-bold mb-6">
          Contact <span className="text-blue-500">Us</span>
        </h2>
        <p className="text-gray-300 mb-12">
          Have questions or need support? We’re here to help.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Address */}
          <div className="bg-gray-800 rounded-xl p-8 shadow-md">
            <h3 className="text-2xl font-semibold text-blue-500 mb-4">
              Headquarters
            </h3>
            <p className="text-gray-300 leading-relaxed">
              ParkIt HQ <br />
              5th Floor, Tech Park Building <br />
              MG Road, Bengaluru <br />
              Karnataka, India
            </p>
          </div>

          {/* Emails */}
          <div className="bg-gray-800 rounded-xl p-8 shadow-md">
            <h3 className="text-2xl font-semibold text-blue-500 mb-4">
              Email
            </h3>
            <p className="text-gray-300">
              support@parkit.com <br />
              contact@parkit.com
            </p>
          </div>

          {/* Phone Numbers */}
          <div className="bg-gray-800 rounded-xl p-8 shadow-md">
            <h3 className="text-2xl font-semibold text-blue-500 mb-4">
              Phone
            </h3>
            <p className="text-gray-300">
              +91 98765 43210 <br />
              +91 91234 56789
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactUs;

