function validateIdentity(CIN) {

  if (CIN <= 1) {
    return "Rejected: Identity pattern shows external links.";
  }

  for (let i = 2; i < CIN; i++) {

    if (CIN % i === 0) {
      return "Rejected: Identity pattern shows external links.";
    }
  }

  return "Agent Approved: Identity pattern is untraceable.";
}

