
const SecurityTip = () => {
  return (
    <div className="max-w-4xl mx-auto mt-8 px-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          <span className="font-medium">Astuces :</span>{" "}
          <a 
            href="#" 
            className="text-blue-900 hover:text-blue-700 underline"
          >
            Nos conseils pour sécuriser vos opérations et données.
          </a>
        </p>
      </div>
    </div>
  );
};

export default SecurityTip;
