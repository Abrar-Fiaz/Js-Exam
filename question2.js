function checkSecurityLevel(temporalCode) {

  let code = temporalCode.toString();

  let length = code.length;

  if (length >= 10) {
    return "Security Level: Omega";
  } else {
    return "Security Level: Sigma";
  }
}

