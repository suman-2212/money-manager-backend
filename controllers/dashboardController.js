const Transaction = require('../models/Transaction');

// Get monthly dashboard data
exports.getMonthlyData = async (req, res) => {
    try {
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

        // Get all transactions for the month
        const transactions = await Transaction.find({
            date: { $gte: startOfMonth, $lte: endOfMonth },
        }).sort({ date: 1 });

        // Group by day
        const dailyData = {};
        transactions.forEach(t => {
            const day = new Date(t.date).getDate();
            if (!dailyData[day]) {
                dailyData[day] = { income: 0, expense: 0 };
            }
            if (t.type === 'income') {
                dailyData[day].income += t.amount;
            } else {
                dailyData[day].expense += t.amount;
            }
        });

        // Convert to chart format
        const chartData = Object.keys(dailyData).map(day => ({
            name: `Day ${day}`,
            income: dailyData[day].income,
            expense: dailyData[day].expense,
        }));

        res.json({
            success: true,
            period: 'monthly',
            chartData,
            totalIncome: transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0),
            totalExpense: transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0),
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching monthly data',
            error: error.message,
        });
    }
};

// Get weekly dashboard data
exports.getWeeklyData = async (req, res) => {
    try {
        const now = new Date();
        const dayOfWeek = now.getDay();
        const startOfWeek = new Date(now);
        startOfWeek.setDate(now.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1));
        startOfWeek.setHours(0, 0, 0, 0);

        const endOfWeek = new Date(startOfWeek);
        endOfWeek.setDate(startOfWeek.getDate() + 6);
        endOfWeek.setHours(23, 59, 59, 999);

        // Get all transactions for the week
        const transactions = await Transaction.find({
            date: { $gte: startOfWeek, $lte: endOfWeek },
        }).sort({ date: 1 });

        // Group by day of week
        const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        const dailyData = weekDays.reduce((acc, day) => {
            acc[day] = { income: 0, expense: 0 };
            return acc;
        }, {});

        transactions.forEach(t => {
            const date = new Date(t.date);
            const dayIndex = date.getDay();
            const dayName = weekDays[dayIndex === 0 ? 6 : dayIndex - 1];

            if (t.type === 'income') {
                dailyData[dayName].income += t.amount;
            } else {
                dailyData[dayName].expense += t.amount;
            }
        });

        // Convert to chart format
        const chartData = weekDays.map(day => ({
            name: day,
            income: dailyData[day].income,
            expense: dailyData[day].expense,
        }));

        res.json({
            success: true,
            period: 'weekly',
            chartData,
            totalIncome: transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0),
            totalExpense: transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0),
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching weekly data',
            error: error.message,
        });
    }
};

// Get yearly dashboard data
exports.getYearlyData = async (req, res) => {
    try {
        const now = new Date();
        const startOfYear = new Date(now.getFullYear(), 0, 1);
        const endOfYear = new Date(now.getFullYear(), 11, 31, 23, 59, 59);

        // Get all transactions for the year
        const transactions = await Transaction.find({
            date: { $gte: startOfYear, $lte: endOfYear },
        }).sort({ date: 1 });

        // Group by month
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const monthlyData = months.reduce((acc, month) => {
            acc[month] = { income: 0, expense: 0 };
            return acc;
        }, {});

        transactions.forEach(t => {
            const month = months[new Date(t.date).getMonth()];
            if (t.type === 'income') {
                monthlyData[month].income += t.amount;
            } else {
                monthlyData[month].expense += t.amount;
            }
        });

        // Convert to chart format
        const chartData = months.map(month => ({
            name: month,
            income: monthlyData[month].income,
            expense: monthlyData[month].expense,
        }));

        res.json({
            success: true,
            period: 'yearly',
            chartData,
            totalIncome: transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0),
            totalExpense: transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0),
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching yearly data',
            error: error.message,
        });
    }
};

// Get summary data
exports.getSummaryData = async (req, res) => {
    try {
        // Get all transactions
        const transactions = await Transaction.find();

        // Calculate totals
        const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
        const totalExpense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

        // Group by category
        const categoryData = {};
        transactions.forEach(t => {
            const key = `${t.type}-${t.category}`;
            if (!categoryData[key]) {
                categoryData[key] = {
                    type: t.type,
                    category: t.category,
                    total: 0,
                };
            }
            categoryData[key].total += t.amount;
        });

        // Separate income and expense categories
        const byCategory = {
            income: [],
            expense: [],
        };

        Object.values(categoryData).forEach(item => {
            byCategory[item.type].push({
                category: item.category,
                total: item.total,
            });
        });

        // Sort by total (descending)
        byCategory.income.sort((a, b) => b.total - a.total);
        byCategory.expense.sort((a, b) => b.total - a.total);

        res.json({
            success: true,
            totalIncome,
            totalExpense,
            balance: totalIncome - totalExpense,
            byCategory,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching summary data',
            error: error.message,
        });
    }
};
