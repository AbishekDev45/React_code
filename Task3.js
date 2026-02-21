function calculateSalary(basic) {
  return new Promise((resolve, reject) => {
    if (basic <= 0) reject("Invalid Salary");

    let hra = basic * 0.2;
    let da = basic * 0.1;
    let gross = basic + hra + da;

    let tax = gross > 50000 ? gross * 0.05 : 0;
    let net = gross - tax;

    resolve("Net Salary: " + net);
  });
}

calculateSalary(0)
  .then(res => console.log(res))
  .catch(err => console.log(err));
