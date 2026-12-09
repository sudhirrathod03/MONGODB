import express from "express";
import connectDB from "../config/db.js";
import Employee from "../model/employeeModel.js";
import employees from "../config/data.js";
const app = express();

const PORT = 8080;

const match = await Employee.aggregate([
  {
    $match: {
      department: "IT",
    },
  },
]);

//select field
const select = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      salary: 1,
      department: 1,
      _id: 0,
    },
  },
]);

//rename
const rename = await Employee.aggregate([
  {
    $project: {
      name: "$empName",
      income: "$salary",
      _id: 0,
    },
  },
]);

//create field
const createField = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      salary: 1,
      yearlySalary: {
        $multiply: ["$salary", 12],
      },
    },
  },
]);

//group

const groupDepartment = await Employee.aggregate([
  {
    $group: {
      _id: "$department",
      maxSalary: { $max: "$salary" },
    },
  },
]);



const sort = await Employee.aggregate([
  {
    $sort: {
      salary: 1, //1 -> asc, -1 -> desc
    },
  },
]);

// console.log(sort);

//limit

const limit = await Employee.aggregate([
  {
    $sort: {
      salary: -1,
    },
  },
  {
    $limit: 3,
  },
]);

// console.log(limit);

const count = await Employee.aggregate([
  {
    $match: {
      department: "IT",
    },
  },
  {
    $count: "totalITemployees",
  },
]);

//Q1 Return all employees whose department is "IT".

const findAllItEmp = await Employee.aggregate([
  {
    $match: {
      department: "IT",
    },
  },
]);

// Q2 Return employees whose city is "Mumbai".

const empWithCityMumbai = await Employee.aggregate([
  {
    $match: {
      city: "Mumbai",
    },
  },
  {
    $project: {
      empName: 1,
      _id: 0,
    },
  },
]);

// Q23 Return employee name and salary whose city is "Mumbai"
const empWithCityMumbai = await Employee.aggregate([
  {
    $match: {
      city: "Mumbai",
    },
  },
  {
    $project: {
      empName: 1,
       salary: 1,
      _id: 0,
    },
  },
]);

// Q3 Return only empName and salary.
const filterEmp = await Employee.aggregate([
  {
    $project:{
      empName:1,
      salary:1,
      _id:0
    }
  }
])

// Q4 renmae - Return:empName → name salary → income

const reName = await Employee.aggregate([
  {
    $project:{
      name:"$empName",
      income:"$salary",
      _id:0
    }
  }
])

// Q5 Return employees sorted by salary lowest to highest.

const sortSalaryAsc = await Employee.aggregate([
  {
    $project:{
      empName:1,
      _id:0,
      salary:1
    }
  },

 {
  $sort:{
    salary:1
  }
 }
])

// Q6 Return employees sorted by salary highest to lowest.
const sortSalaryDesc = await Employee.aggregate([
  {
    $project:{
      empName:1,
      salary:1,
      _id:0
    }
  },{
    $sort:{
      salary:-1
    }
  }
])
console.log(sortSalaryDesc);


// Q7Sort employees from youngest to oldest.

const sortByAge = await Employee.aggregate([
  {
    $project:{
      empName:1,
      age:1,
      _id:0
    }
  },
  {
    $sort:{
      age:1
    }
  }
])

// Q8 Skip first 2 employees
const skipEmployees = await Employee.aggregate([
  {
    $sort: {
      salary: -1,
    },
  },
  {
    $skip: 2,
  },
]);

console.log(skipEmployees);

// Q9 Department-wise salary statistics
const departmentStats = await Employee.aggregate([
  {
    $group: {
      _id: "$department",
      totalSalary: { $sum: "$salary" },
      averageSalary: { $avg: "$salary" },
      highestSalary: { $max: "$salary" },
      lowestSalary: { $min: "$salary" },
    },
  },
]);
console.log(departmentStats);

const employeeSkills = await Employee.aggregate([
  {
    $unwind: "$skills",
  },
  {
    $project: {
      empName: 1,
      skills: 1,
      _id: 0,
    },
  },
]);

console.log(employeeSkills);


const employeesByDepartment = await Employee.aggregate([
  {
    $group: {
      _id: "$department",
      totalEmployees: { $sum: 1 },
    },
  },
]);

console.log(employeesByDepartment);


const itSalaryStats = await Employee.aggregate([
  {
    $match: {
      department: "IT",
    },
  },
  {
    $group: {
      _id: "$department",
      averageSalary: { $avg: "$salary" },
      totalSalary: { $sum: "$salary" },
    },
  },
]);

console.log(itSalaryStats);

const employeesStartingWithA = await Employee.aggregate([
  {
    $match: {
      empName: {
        $regex: "^A",
        $options: "i",
      },
    },
  },
  {
    $project: {
      empName: 1,
      salary: 1,
      department: 1,
      _id: 0,
    },
  },
]);

console.log(employeesStartingWithA);

const employeeStats = await Employee.aggregate([
  {
    $facet: {
      employees: [
        {
          $sort: {
            salary: -1,
          },
        },
        {
          $limit: 5,
        },
        {
          $project: {
            empName: 1,
            salary: 1,
            _id: 0,
          },
        },
      ],

      totalEmployees: [
        {
          $count: "count",
        },
      ],
    },
  },
]);

const employeeInfo = await Employee.aggregate([
  {
    $replaceWith: {
      $mergeObjects: [
        {
          employee: "$empName",
          income: "$salary",
        },
        {
          department: "$department",
        },
      ],
    },
  },
]);

console.log(employeeInfo);

const employees = await Employee.aggregate([
  {
    $match: {
      department: {
        $in: ["IT", "HR"],
      },
    },
  },
  {
    $project: {
      empName: 1,
      department: 1,
      salary: 1,
      _id: 0,
    },
  },
]);

console.log(employees);

const departmentStats = await Employee.aggregate([
  {
    $group: {
      _id: "$department",
      totalSalary: { $sum: "$salary" },
      averageSalary: { $avg: "$salary" },
      highestSalary: { $max: "$salary" },
      lowestSalary: { $min: "$salary" },
    },
  },
  {
    $out: "departmentStats",
  },
]);

const departmentStats = await Employee.aggregate([
  {
    $group: {
      _id: "$department",
      totalEmployees: { $sum: 1 },
      averageSalary: { $avg: "$salary" },
    },
  },
  {
    $merge: {
      into: "departmentStats",
      on: "_id",
      whenMatched: "merge",
      whenNotMatched: "insert",
    },
  },
]);

console.log(departmentStats);

const employeeSkills = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      firstSkill: {
        $arrayElemAt: ["$skills", 0],
      },
      _id: 0,
    },
  },
]);

console.log(employeeSkills);
const employeeCities = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      city: {
        $ifNull: ["$city", "Not Provided"],
      },
      _id: 0,
    },
  },
]);

console.log(employeeCities);

const employeeBonus = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      salary: 1,
      salaryWithBonus: {
        $ceil: {
          $multiply: ["$salary", 1.1],
        },
      },
      _id: 0,
    },
  },
]);

console.log(employeeBonus);

const employeeBonus = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      salary: 1,
      salaryWithBonus: {
        $ceil: {
          $multiply: ["$salary", 1.1],
        },
      },
      _id: 0,
    },
  },
]);

console.log(employeeBonus);

const employeesUppercase = await Employee.aggregate([
  {
    $project: {
      empName: {
        $toUpper: "$empName",
      },
      department: {
        $toUpper: "$department",
      },
      _id: 0,
    },
  },
]);

console.log(employeesUppercase);
const employeeDetails = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      employeeInfo: {
        $concat: [
          "$empName",
          " works in ",
          "$department",
        ],
      },
      _id: 0,
    },
  },
]);

console.log(employeeDetails);
const roundedSalaries = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      salary: 1,
      salaryInThousands: {
        $round: [{ $divide: ["$salary", 1000] }, 2],
      },
      _id: 0,
    },
  },
]);

console.log(roundedSalaries);
const employees1 = await Employee.aggregate([
  {
    $match: {
      $expr: {
        $gt: [{ $strLenCP: "$empName" }, 5],
      },
    },
  },
  {
    $project: {
      empName: 1,
      _id: 0,
    },
  },
]);

console.log(employees1);
const employees = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      firstName: {
        $arrayElemAt: [
          { $split: ["$empName", " "] },
          0,
        ],
      },
      _id: 0,
    },
  },
]);

console.log(employees);

const employees3 = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      selectedSkills: {
        $filter: {
          input: "$skills",
          as: "skill",
          cond: {
            $in: ["$$skill", ["React", "Node.js"]],
          },
        },
      },
      _id: 0,
    },
  },
]);

console.log(employees3);


const employees4 = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      upperCaseSkills: {
        $map: {
          input: "$skills",
          as: "skill",
          in: {
            $toUpper: "$$skill",
          },
        },
      },
      _id: 0,
    },
  },
]);

console.log(employees4);

const employees5 = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      totalScore: {
        $reduce: {
          input: "$scores",
          initialValue: 0,
          in: {
            $add: ["$$value", "$$this"],
          },
        },
      },
      _id: 0,
    },
  },
]);

console.log(employees5);

const employees6 = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      sortedScores: {
        $sortArray: {
          input: "$scores",
          sortBy: -1,
        },
      },
      _id: 0,
    },
  },
]);

console.log(employees6);

const employees7 = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      allSkills: {
        $setUnion: ["$technicalSkills", "$additionalSkills"],
      },
      _id: 0,
    },
  },
]);

console.log(employees7);

const employees8 = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      totalSkills: {
        $size: "$skills",
      },
      _id: 0,
    },
  },
]);

console.log(employees8);

const employees9 = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      reversedSkills: {
        $reverseArray: "$skills",
      },
      _id: 0,
    },
  },
]);

console.log(employees9);

const employees10 = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      skills: 1,
      isSkillsArray: {
        $isArray: "$skills",
      },
      _id: 0,
    },
  },
]);

console.log(employees10);

const employees11 = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      pendingSkills: {
        $setDifference: [
          "$requiredSkills",
          "$completedSkills"
        ],
      },
      _id: 0,
    },
  },
]);

console.log(employees11);

const employees12 = await Employee.aggregate([
  {
    $group: {
      _id: null,
      names: { $push: "$empName" },
      salaries: { $push: "$salary" },
    },
  },
  {
    $project: {
      employeeDetails: {
        $zip: {
          inputs: ["$names", "$salaries"],
        },
      },
      _id: 0,
    },
  },
]);



const employees13 = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      sequence: {
        $range: [1, 6],
      },
      _id: 0,
    },
  },
]);

console.log(employees13);

const employees14 = await Employee.aggregate([
  {
    $group: {
      _id: null,
      names: { $push: "$empName" },
      salaries: { $push: "$salary" },
    },
  },
  {
    $project: {
      employeeDetails: {
        $zip: {
          inputs: ["$names", "$salaries"],
        },
      },
      _id: 0,
    },
  },
]);
const employees14 = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      salary: 1,
      remainder: {
        $mod: ["$salary", 2],
      },
      _id: 0,
    },
  },
]);

const employees15 = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      salary: 1,
      salaryType: {
        $type: "$salary",
      },
      _id: 0,
    },
  },
]);


const employees16 = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      performanceDetails: {
        $objectToArray: "$performance",
      },
      _id: 0,
    },
  },
]);
const employees16 = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      performanceObject: {
        $arrayToObject: "$performance",
      },
      _id: 0,
    },
  },
]);


const employees17 = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      originalSalary: "$salary",
      convertedSalary: {
        $toInt: "$salary",
      },
      _id: 0,
    },
  },
]);



const employees18 = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      originalSalary: "$salary",
      convertedSalary: {
        $toDouble: "$salary",
      },
      _id: 0,
    },
  },
]);

const employees19 = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      salary: 1,
      salaryString: {
        $toString: "$salary",
      },
      _id: 0,
    },
  },
]);

const employees20 = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      originalDate: "$joiningDate",
      convertedDate: {
        $toDate: "$joiningDate",
      },
      _id: 0,
    },
  },
]);

const employees21 = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      formattedDate: {
        $dateToString: {
          date: "$joiningDate",
          format: "%d-%m-%Y",
        },
      },
      _id: 0,
    },
  },
]);

const employees22 = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      joiningDate: 1,
      yearsOfExperience: {
        $dateDiff: {
          startDate: "$joiningDate",
          endDate: "$$NOW",
          unit: "year",
        },
      },
      _id: 0,
    },
  },
]);

const employees23 = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      joiningDate: 1,
      probationEndDate: {
        $dateAdd: {
          startDate: "$joiningDate",
          unit: "month",
          amount: 6,
        },
      },
      _id: 0,
    },
  },
]);
const employees24 = await Employee.aggregate([
  {
    $project: {
      empName: 1,
      contractEndDate: 1,
      reminderDate: {
        $dateSubtract: {
          startDate: "$contractEndDate",
          unit: "day",
          amount: 30,
        },
      },
      _id: 0,
    },
  },
]);




app.listen(PORT, () => {
  console.log("server strated!");
});
