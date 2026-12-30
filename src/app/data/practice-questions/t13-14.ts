import { PracticeTopicGroup } from './types';

export const TOPICS_13_14: PracticeTopicGroup[] = [
  {
    id: 'matrix',
    order: 13,
    title: 'Matrix',
    icon: '⊞',
    description: '2D traversals, rotation, spiral order, islands, and shortest maze path.',
    questions: [
      {
        id: 'mat-1',
        title: 'Search an element in a 2D matrix.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'When each row and each column is sorted in ascending order, start at the top-right corner: step down if the current value is smaller than target, or step left if it is larger.',
        sampleInput: 'mat = [[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16], [10, 13, 14, 17]]; targets = 5, 20',
        sampleOutput: 'Found 5: true\nFound 20: false',
        timeComplexity: 'O(m + n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

bool searchMatrix(const vector<vector<int>>& mat, int target) {
    if (mat.empty() || mat[0].empty()) return false;
    int m = static_cast<int>(mat.size());
    int n = static_cast<int>(mat[0].size());
    int r = 0, c = n - 1;

    while (r < m && c >= 0) {
        if (mat[r][c] == target) return true;
        if (mat[r][c] < target) r++;
        else c--;
    }
    return false;
}

int main() {
    vector<vector<int>> mat = {
        {1, 4, 7, 11},
        {2, 5, 8, 12},
        {3, 6, 9, 16},
        {10, 13, 14, 17}
    };
    cout << boolalpha;
    cout << "Found 5: " << searchMatrix(mat, 5) << endl;
    cout << "Found 20: " << searchMatrix(mat, 20) << endl;
    return 0;
}`,
          java: `public class Main {
    static boolean searchMatrix(int[][] mat, int target) {
        if (mat.length == 0 || mat[0].length == 0) return false;
        int m = mat.length, n = mat[0].length;
        int r = 0, c = n - 1;

        while (r < m && c >= 0) {
            if (mat[r][c] == target) return true;
            if (mat[r][c] < target) r++;
            else c--;
        }
        return false;
    }

    public static void main(String[] args) {
        int[][] mat = {
            {1, 4, 7, 11},
            {2, 5, 8, 12},
            {3, 6, 9, 16},
            {10, 13, 14, 17}
        };
        System.out.println("Found 5: " + searchMatrix(mat, 5));
        System.out.println("Found 20: " + searchMatrix(mat, 20));
    }
}`,
          python: `def search_matrix(mat, target):
    if not mat or not mat[0]:
        return False
    m, n = len(mat), len(mat[0])
    r, c = 0, n - 1

    while r < m and c >= 0:
        if mat[r][c] == target:
            return True
        if mat[r][c] < target:
            r += 1
        else:
            c -= 1
    return False


if __name__ == "__main__":
    mat = [
        [1, 4, 7, 11],
        [2, 5, 8, 12],
        [3, 6, 9, 16],
        [10, 13, 14, 17],
    ]
    print("Found 5:", search_matrix(mat, 5))
    print("Found 20:", search_matrix(mat, 20))`,
        },
      },
      {
        id: 'mat-2',
        title: 'Print a matrix in spiral order.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Maintain four boundaries (top, bottom, left, right). Peel one layer at a time—top row, right column, bottom row (if top <= bottom), and left column (if left <= right)—shrinking the boundaries inward.',
        sampleInput: 'mat = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]',
        sampleOutput: 'Spiral order: [1, 2, 3, 6, 9, 8, 7, 4, 5]',
        timeComplexity: 'O(m * n)',
        spaceComplexity: 'O(1) extra',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

vector<int> spiralOrder(const vector<vector<int>>& mat) {
    vector<int> res;
    if (mat.empty() || mat[0].empty()) return res;
    int top = 0, bottom = static_cast<int>(mat.size()) - 1;
    int left = 0, right = static_cast<int>(mat[0].size()) - 1;

    while (top <= bottom && left <= right) {
        for (int c = left; c <= right; ++c) res.push_back(mat[top][c]);
        top++;
        for (int r = top; r <= bottom; ++r) res.push_back(mat[r][right]);
        right--;
        if (top <= bottom) {
            for (int c = right; c >= left; --c) res.push_back(mat[bottom][c]);
            bottom--;
        }
        if (left <= right) {
            for (int r = bottom; r >= top; --r) res.push_back(mat[r][left]);
            left++;
        }
    }
    return res;
}

int main() {
    vector<vector<int>> mat = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9}
    };
    vector<int> res = spiralOrder(mat);
    cout << "Spiral order: ";
    for (int x : res) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static List<Integer> spiralOrder(int[][] mat) {
        List<Integer> res = new ArrayList<>();
        if (mat.length == 0 || mat[0].length == 0) return res;
        int top = 0, bottom = mat.length - 1;
        int left = 0, right = mat[0].length - 1;

        while (top <= bottom && left <= right) {
            for (int c = left; c <= right; c++) res.add(mat[top][c]);
            top++;
            for (int r = top; r <= bottom; r++) res.add(mat[r][right]);
            right--;
            if (top <= bottom) {
                for (int c = right; c >= left; c--) res.add(mat[bottom][c]);
                bottom--;
            }
            if (left <= right) {
                for (int r = bottom; r >= top; r--) res.add(mat[r][left]);
                left++;
            }
        }
        return res;
    }

    public static void main(String[] args) {
        int[][] mat = {
            {1, 2, 3},
            {4, 5, 6},
            {7, 8, 9}
        };
        System.out.println("Spiral order: " + spiralOrder(mat));
    }
}`,
          python: `def spiral_order(mat):
    res = []
    if not mat or not mat[0]:
        return res
    top, bottom = 0, len(mat) - 1
    left, right = 0, len(mat[0]) - 1

    while top <= bottom and left <= right:
        for c in range(left, right + 1):
            res.append(mat[top][c])
        top += 1
        for r in range(top, bottom + 1):
            res.append(mat[r][right])
        right -= 1
        if top <= bottom:
            for c in range(right, left - 1, -1):
                res.append(mat[bottom][c])
            bottom -= 1
        if left <= right:
            for r in range(bottom, top - 1, -1):
                res.append(mat[r][left])
            left += 1
    return res


if __name__ == "__main__":
    mat = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9],
    ]
    print("Spiral order:", spiral_order(mat))`,
        },
      },
      {
        id: 'mat-3',
        title: 'Rotate a matrix by 90 degrees.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'To rotate an n x n matrix 90 degrees clockwise in place, first transpose across the main diagonal, then reverse every row.',
        sampleInput: 'mat = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]',
        sampleOutput: 'Rotated matrix:\n[7, 4, 1]\n[8, 5, 2]\n[9, 6, 3]',
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

void rotate90Clockwise(vector<vector<int>>& mat) {
    int n = static_cast<int>(mat.size());
    for (int i = 0; i < n; ++i) {
        for (int j = i + 1; j < n; ++j) {
            swap(mat[i][j], mat[j][i]);
        }
    }
    for (auto& row : mat) reverse(row.begin(), row.end());
}

int main() {
    vector<vector<int>> mat = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9}
    };
    rotate90Clockwise(mat);
    cout << "Rotated matrix:" << endl;
    for (const auto& row : mat) {
        for (int x : row) cout << x << " ";
        cout << endl;
    }
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static void rotate90Clockwise(int[][] mat) {
        int n = mat.length;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                int temp = mat[i][j];
                mat[i][j] = mat[j][i];
                mat[j][i] = temp;
            }
        }
        for (int i = 0; i < n; i++) {
            for (int l = 0, r = n - 1; l < r; l++, r--) {
                int temp = mat[i][l];
                mat[i][l] = mat[i][r];
                mat[i][r] = temp;
            }
        }
    }

    public static void main(String[] args) {
        int[][] mat = {
            {1, 2, 3},
            {4, 5, 6},
            {7, 8, 9}
        };
        rotate90Clockwise(mat);
        System.out.println("Rotated matrix:");
        for (int[] row : mat) {
            System.out.println(Arrays.toString(row));
        }
    }
}`,
          python: `def rotate_90_clockwise(mat):
    n = len(mat)
    for i in range(n):
        for j in range(i + 1, n):
            mat[i][j], mat[j][i] = mat[j][i], mat[i][j]
    for row in mat:
        row.reverse()


if __name__ == "__main__":
    mat = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9],
    ]
    rotate_90_clockwise(mat)
    print("Rotated matrix:")
    for row in mat:
        print(row)`,
        },
      },
      {
        id: 'mat-4',
        title: 'Transpose a matrix.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Flip the matrix over its main diagonal by placing each element mat[r][c] at result[c][r]. This works for both square and rectangular m x n matrices.',
        sampleInput: 'mat = [[1, 2, 3], [4, 5, 6]]',
        sampleOutput: 'Transposed matrix:\n[1, 4]\n[2, 5]\n[3, 6]',
        timeComplexity: 'O(m * n)',
        spaceComplexity: 'O(m * n)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

vector<vector<int>> transpose(const vector<vector<int>>& mat) {
    int m = static_cast<int>(mat.size());
    int n = static_cast<int>(mat[0].size());
    vector<vector<int>> res(n, vector<int>(m));
    for (int r = 0; r < m; ++r) {
        for (int c = 0; c < n; ++c) {
            res[c][r] = mat[r][c];
        }
    }
    return res;
}

int main() {
    vector<vector<int>> mat = {
        {1, 2, 3},
        {4, 5, 6}
    };
    vector<vector<int>> res = transpose(mat);
    cout << "Transposed matrix:" << endl;
    for (const auto& row : res) {
        for (int x : row) cout << x << " ";
        cout << endl;
    }
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int[][] transpose(int[][] mat) {
        int m = mat.length, n = mat[0].length;
        int[][] res = new int[n][m];
        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                res[c][r] = mat[r][c];
            }
        }
        return res;
    }

    public static void main(String[] args) {
        int[][] mat = {
            {1, 2, 3},
            {4, 5, 6}
        };
        int[][] res = transpose(mat);
        System.out.println("Transposed matrix:");
        for (int[] row : res) {
            System.out.println(Arrays.toString(row));
        }
    }
}`,
          python: `def transpose(mat):
    m, n = len(mat), len(mat[0])
    return [[mat[r][c] for r in range(m)] for c in range(n)]


if __name__ == "__main__":
    mat = [
        [1, 2, 3],
        [4, 5, 6],
    ]
    print("Transposed matrix:")
    for row in transpose(mat):
        print(row)`,
        },
      },
      {
        id: 'mat-5',
        title: 'Find the boundary traversal of a matrix.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Handle single-row and single-column matrices directly to avoid duplicates. Otherwise walk the top row, right column, bottom row (right to left), and left column (bottom to top).',
        sampleInput: 'mat = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]',
        sampleOutput: 'Boundary traversal: [1, 2, 3, 4, 8, 12, 11, 10, 9, 5]',
        timeComplexity: 'O(m + n)',
        spaceComplexity: 'O(1) extra',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

vector<int> boundaryTraversal(const vector<vector<int>>& mat) {
    vector<int> res;
    if (mat.empty() || mat[0].empty()) return res;
    int m = static_cast<int>(mat.size());
    int n = static_cast<int>(mat[0].size());

    if (m == 1) {
        for (int c = 0; c < n; ++c) res.push_back(mat[0][c]);
    } else if (n == 1) {
        for (int r = 0; r < m; ++r) res.push_back(mat[r][0]);
    } else {
        for (int c = 0; c < n; ++c) res.push_back(mat[0][c]);
        for (int r = 1; r < m; ++r) res.push_back(mat[r][n - 1]);
        for (int c = n - 2; c >= 0; --c) res.push_back(mat[m - 1][c]);
        for (int r = m - 2; r >= 1; --r) res.push_back(mat[r][0]);
    }
    return res;
}

int main() {
    vector<vector<int>> mat = {
        {1, 2, 3, 4},
        {5, 6, 7, 8},
        {9, 10, 11, 12}
    };
    vector<int> res = boundaryTraversal(mat);
    cout << "Boundary traversal: ";
    for (int x : res) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static List<Integer> boundaryTraversal(int[][] mat) {
        List<Integer> res = new ArrayList<>();
        if (mat.length == 0 || mat[0].length == 0) return res;
        int m = mat.length, n = mat[0].length;

        if (m == 1) {
            for (int c = 0; c < n; c++) res.add(mat[0][c]);
        } else if (n == 1) {
            for (int r = 0; r < m; r++) res.add(mat[r][0]);
        } else {
            for (int c = 0; c < n; c++) res.add(mat[0][c]);
            for (int r = 1; r < m; r++) res.add(mat[r][n - 1]);
            for (int c = n - 2; c >= 0; c--) res.add(mat[m - 1][c]);
            for (int r = m - 2; r >= 1; r--) res.add(mat[r][0]);
        }
        return res;
    }

    public static void main(String[] args) {
        int[][] mat = {
            {1, 2, 3, 4},
            {5, 6, 7, 8},
            {9, 10, 11, 12}
        };
        System.out.println("Boundary traversal: " + boundaryTraversal(mat));
    }
}`,
          python: `def boundary_traversal(mat):
    if not mat or not mat[0]:
        return []
    m, n = len(mat), len(mat[0])
    if m == 1:
        return list(mat[0])
    if n == 1:
        return [mat[r][0] for r in range(m)]

    res = [mat[0][c] for c in range(n)]
    res.extend(mat[r][n - 1] for r in range(1, m))
    res.extend(mat[m - 1][c] for c in range(n - 2, -1, -1))
    res.extend(mat[r][0] for r in range(m - 2, 0, -1))
    return res


if __name__ == "__main__":
    mat = [
        [1, 2, 3, 4],
        [5, 6, 7, 8],
        [9, 10, 11, 12],
    ]
    print("Boundary traversal:", boundary_traversal(mat))`,
        },
      },
      {
        id: 'mat-6',
        title: 'Set matrix zeroes (if an element is 0, set its row and column to 0).',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Reuse the first row and first column as O(1)-space marker arrays after recording whether they originally contained any zero. Zero out marked interior cells first, then update the first row and column.',
        sampleInput: 'mat = [[1, 1, 1], [1, 0, 1], [1, 1, 1]]',
        sampleOutput: 'Result matrix:\n[1, 0, 1]\n[0, 0, 0]\n[1, 0, 1]',
        timeComplexity: 'O(m * n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

void setZeroes(vector<vector<int>>& mat) {
    int m = static_cast<int>(mat.size());
    int n = static_cast<int>(mat[0].size());
    bool firstRowZero = false, firstColZero = false;

    for (int c = 0; c < n; ++c) if (mat[0][c] == 0) firstRowZero = true;
    for (int r = 0; r < m; ++r) if (mat[r][0] == 0) firstColZero = true;

    for (int r = 1; r < m; ++r) {
        for (int c = 1; c < n; ++c) {
            if (mat[r][c] == 0) mat[r][0] = mat[0][c] = 0;
        }
    }
    for (int r = 1; r < m; ++r) {
        for (int c = 1; c < n; ++c) {
            if (mat[r][0] == 0 || mat[0][c] == 0) mat[r][c] = 0;
        }
    }
    if (firstRowZero) for (int c = 0; c < n; ++c) mat[0][c] = 0;
    if (firstColZero) for (int r = 0; r < m; ++r) mat[r][0] = 0;
}

int main() {
    vector<vector<int>> mat = {
        {1, 1, 1},
        {1, 0, 1},
        {1, 1, 1}
    };
    setZeroes(mat);
    cout << "Result matrix:" << endl;
    for (const auto& row : mat) {
        for (int x : row) cout << x << " ";
        cout << endl;
    }
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static void setZeroes(int[][] mat) {
        int m = mat.length, n = mat[0].length;
        boolean firstRowZero = false, firstColZero = false;

        for (int c = 0; c < n; c++) if (mat[0][c] == 0) firstRowZero = true;
        for (int r = 0; r < m; r++) if (mat[r][0] == 0) firstColZero = true;

        for (int r = 1; r < m; r++) {
            for (int c = 1; c < n; c++) {
                if (mat[r][c] == 0) {
                    mat[r][0] = 0;
                    mat[0][c] = 0;
                }
            }
        }
        for (int r = 1; r < m; r++) {
            for (int c = 1; c < n; c++) {
                if (mat[r][0] == 0 || mat[0][c] == 0) mat[r][c] = 0;
            }
        }
        if (firstRowZero) for (int c = 0; c < n; c++) mat[0][c] = 0;
        if (firstColZero) for (int r = 0; r < m; r++) mat[r][0] = 0;
    }

    public static void main(String[] args) {
        int[][] mat = {
            {1, 1, 1},
            {1, 0, 1},
            {1, 1, 1}
        };
        setZeroes(mat);
        System.out.println("Result matrix:");
        for (int[] row : mat) {
            System.out.println(Arrays.toString(row));
        }
    }
}`,
          python: `def set_zeroes(mat):
    m, n = len(mat), len(mat[0])
    first_row_zero = any(mat[0][c] == 0 for c in range(n))
    first_col_zero = any(mat[r][0] == 0 for r in range(m))

    for r in range(1, m):
        for c in range(1, n):
            if mat[r][c] == 0:
                mat[r][0] = mat[0][c] = 0

    for r in range(1, m):
        for c in range(1, n):
            if mat[r][0] == 0 or mat[0][c] == 0:
                mat[r][c] = 0

    if first_row_zero:
        for c in range(n):
            mat[0][c] = 0
    if first_col_zero:
        for r in range(m):
            mat[r][0] = 0


if __name__ == "__main__":
    mat = [
        [1, 1, 1],
        [1, 0, 1],
        [1, 1, 1],
    ]
    set_zeroes(mat)
    print("Result matrix:")
    for row in mat:
        print(row)`,
        },
      },
      {
        id: 'mat-7',
        title: 'Find the maximum sum submatrix.',
        difficulty: 'Hard',
        kind: 'code',
        explanation:
          "Fix every pair of top and bottom rows, collapse the column sums between them into a 1D array, and run Kadane's algorithm on that array to find the best left/right span.",
        sampleInput: 'mat = [[1, 2, -1, -4, -20], [-8, -3, 4, 2, 1], [3, 8, 10, 1, 3], [-4, -1, 1, 7, -6]]',
        sampleOutput: 'Max submatrix sum: 29',
        timeComplexity: 'O(m^2 * n)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <algorithm>
#include <climits>
#include <iostream>
#include <vector>
using namespace std;

int maxSumSubmatrix(const vector<vector<int>>& mat) {
    int m = static_cast<int>(mat.size());
    int n = static_cast<int>(mat[0].size());
    int best = INT_MIN;

    for (int top = 0; top < m; ++top) {
        vector<int> colSum(n, 0);
        for (int bottom = top; bottom < m; ++bottom) {
            for (int c = 0; c < n; ++c) colSum[c] += mat[bottom][c];

            int cur = colSum[0], rowBest = colSum[0];
            for (int c = 1; c < n; ++c) {
                cur = max(colSum[c], cur + colSum[c]);
                rowBest = max(rowBest, cur);
            }
            best = max(best, rowBest);
        }
    }
    return best;
}

int main() {
    vector<vector<int>> mat = {
        {1, 2, -1, -4, -20},
        {-8, -3, 4, 2, 1},
        {3, 8, 10, 1, 3},
        {-4, -1, 1, 7, -6}
    };
    cout << "Max submatrix sum: " << maxSumSubmatrix(mat) << endl;
    return 0;
}`,
          java: `public class Main {
    static int maxSumSubmatrix(int[][] mat) {
        int m = mat.length, n = mat[0].length;
        int best = Integer.MIN_VALUE;

        for (int top = 0; top < m; top++) {
            int[] colSum = new int[n];
            for (int bottom = top; bottom < m; bottom++) {
                for (int c = 0; c < n; c++) colSum[c] += mat[bottom][c];

                int cur = colSum[0], rowBest = colSum[0];
                for (int c = 1; c < n; c++) {
                    cur = Math.max(colSum[c], cur + colSum[c]);
                    rowBest = Math.max(rowBest, cur);
                }
                best = Math.max(best, rowBest);
            }
        }
        return best;
    }

    public static void main(String[] args) {
        int[][] mat = {
            {1, 2, -1, -4, -20},
            {-8, -3, 4, 2, 1},
            {3, 8, 10, 1, 3},
            {-4, -1, 1, 7, -6}
        };
        System.out.println("Max submatrix sum: " + maxSumSubmatrix(mat));
    }
}`,
          python: `def max_sum_submatrix(mat):
    m, n = len(mat), len(mat[0])
    best = float("-inf")

    for top in range(m):
        col_sum = [0] * n
        for bottom in range(top, m):
            for c in range(n):
                col_sum[c] += mat[bottom][c]

            cur = row_best = col_sum[0]
            for c in range(1, n):
                cur = max(col_sum[c], cur + col_sum[c])
                row_best = max(row_best, cur)
            best = max(best, row_best)
    return best


if __name__ == "__main__":
    mat = [
        [1, 2, -1, -4, -20],
        [-8, -3, 4, 2, 1],
        [3, 8, 10, 1, 3],
        [-4, -1, 1, 7, -6],
    ]
    print("Max submatrix sum:", max_sum_submatrix(mat))`,
        },
      },
      {
        id: 'mat-8',
        title: 'Multiply two matrices.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'For A (m x p) and B (p x n), each entry C[i][j] equals the dot product of row i of A and column j of B. Loop order i-k-j also improves cache locality by skipping zero entries A[i][k].',
        sampleInput: 'a = [[1, 2, 3], [4, 5, 6]]\nb = [[7, 8], [9, 10], [11, 12]]',
        sampleOutput: 'Product matrix:\n[58, 64]\n[139, 154]',
        timeComplexity: 'O(m * p * n)',
        spaceComplexity: 'O(m * n)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

vector<vector<int>> multiplyMatrices(
    const vector<vector<int>>& a,
    const vector<vector<int>>& b
) {
    int m = static_cast<int>(a.size());
    int p = static_cast<int>(a[0].size());
    int n = static_cast<int>(b[0].size());
    vector<vector<int>> c(m, vector<int>(n, 0));

    for (int i = 0; i < m; ++i) {
        for (int k = 0; k < p; ++k) {
            if (a[i][k] == 0) continue;
            for (int j = 0; j < n; ++j) {
                c[i][j] += a[i][k] * b[k][j];
            }
        }
    }
    return c;
}

int main() {
    vector<vector<int>> a = {
        {1, 2, 3},
        {4, 5, 6}
    };
    vector<vector<int>> b = {
        {7, 8},
        {9, 10},
        {11, 12}
    };
    vector<vector<int>> res = multiplyMatrices(a, b);
    cout << "Product matrix:" << endl;
    for (const auto& row : res) {
        for (int x : row) cout << x << " ";
        cout << endl;
    }
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int[][] multiplyMatrices(int[][] a, int[][] b) {
        int m = a.length, p = a[0].length, n = b[0].length;
        int[][] c = new int[m][n];

        for (int i = 0; i < m; i++) {
            for (int k = 0; k < p; k++) {
                if (a[i][k] == 0) continue;
                for (int j = 0; j < n; j++) {
                    c[i][j] += a[i][k] * b[k][j];
                }
            }
        }
        return c;
    }

    public static void main(String[] args) {
        int[][] a = {
            {1, 2, 3},
            {4, 5, 6}
        };
        int[][] b = {
            {7, 8},
            {9, 10},
            {11, 12}
        };
        int[][] res = multiplyMatrices(a, b);
        System.out.println("Product matrix:");
        for (int[] row : res) {
            System.out.println(Arrays.toString(row));
        }
    }
}`,
          python: `def multiply_matrices(a, b):
    m, p, n = len(a), len(a[0]), len(b[0])
    c = [[0] * n for _ in range(m)]

    for i in range(m):
        for k in range(p):
            if a[i][k] == 0:
                continue
            for j in range(n):
                c[i][j] += a[i][k] * b[k][j]
    return c


if __name__ == "__main__":
    a = [
        [1, 2, 3],
        [4, 5, 6],
    ]
    b = [
        [7, 8],
        [9, 10],
        [11, 12],
    ]
    print("Product matrix:")
    for row in multiply_matrices(a, b):
        print(row)`,
        },
      },
      {
        id: 'mat-9',
        title: 'Check if a matrix is symmetric.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'A matrix is symmetric if it is square and mat[i][j] == mat[j][i] for every pair above the main diagonal (j > i).',
        sampleInput: 'sym = [[1, 2, 3], [2, 4, 5], [3, 5, 6]]\nnonSym = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]',
        sampleOutput: 'sym is symmetric: true\nnonSym is symmetric: false',
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

bool isSymmetric(const vector<vector<int>>& mat) {
    int n = static_cast<int>(mat.size());
    for (int i = 0; i < n; ++i) {
        if (static_cast<int>(mat[i].size()) != n) return false;
        for (int j = i + 1; j < n; ++j) {
            if (mat[i][j] != mat[j][i]) return false;
        }
    }
    return true;
}

int main() {
    vector<vector<int>> sym = {
        {1, 2, 3},
        {2, 4, 5},
        {3, 5, 6}
    };
    vector<vector<int>> nonSym = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9}
    };
    cout << boolalpha;
    cout << "sym is symmetric: " << isSymmetric(sym) << endl;
    cout << "nonSym is symmetric: " << isSymmetric(nonSym) << endl;
    return 0;
}`,
          java: `public class Main {
    static boolean isSymmetric(int[][] mat) {
        int n = mat.length;
        for (int i = 0; i < n; i++) {
            if (mat[i].length != n) return false;
            for (int j = i + 1; j < n; j++) {
                if (mat[i][j] != mat[j][i]) return false;
            }
        }
        return true;
    }

    public static void main(String[] args) {
        int[][] sym = {
            {1, 2, 3},
            {2, 4, 5},
            {3, 5, 6}
        };
        int[][] nonSym = {
            {1, 2, 3},
            {4, 5, 6},
            {7, 8, 9}
        };
        System.out.println("sym is symmetric: " + isSymmetric(sym));
        System.out.println("nonSym is symmetric: " + isSymmetric(nonSym));
    }
}`,
          python: `def is_symmetric(mat):
    n = len(mat)
    for i in range(n):
        if len(mat[i]) != n:
            return False
        for j in range(i + 1, n):
            if mat[i][j] != mat[j][i]:
                return False
    return True


if __name__ == "__main__":
    sym = [
        [1, 2, 3],
        [2, 4, 5],
        [3, 5, 6],
    ]
    non_sym = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9],
    ]
    print("sym is symmetric:", is_symmetric(sym))
    print("non_sym is symmetric:", is_symmetric(non_sym))`,
        },
      },
      {
        id: 'mat-10',
        title: 'Find the diagonal sum of a matrix.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Sum both primary (i, i) and secondary (i, n - 1 - i) diagonal entries in one pass. When n is odd, subtract the center element once so it is not double-counted.',
        sampleInput: 'mat = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]',
        sampleOutput: 'Diagonal sum: 25',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

int diagonalSum(const vector<vector<int>>& mat) {
    int n = static_cast<int>(mat.size()), sum = 0;
    for (int i = 0; i < n; ++i) {
        sum += mat[i][i] + mat[i][n - 1 - i];
    }
    if (n % 2 == 1) sum -= mat[n / 2][n / 2];
    return sum;
}

int main() {
    vector<vector<int>> mat = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9}
    };
    cout << "Diagonal sum: " << diagonalSum(mat) << endl;
    return 0;
}`,
          java: `public class Main {
    static int diagonalSum(int[][] mat) {
        int n = mat.length, sum = 0;
        for (int i = 0; i < n; i++) {
            sum += mat[i][i] + mat[i][n - 1 - i];
        }
        if (n % 2 == 1) sum -= mat[n / 2][n / 2];
        return sum;
    }

    public static void main(String[] args) {
        int[][] mat = {
            {1, 2, 3},
            {4, 5, 6},
            {7, 8, 9}
        };
        System.out.println("Diagonal sum: " + diagonalSum(mat));
    }
}`,
          python: `def diagonal_sum(mat):
    n = len(mat)
    total = sum(mat[i][i] + mat[i][n - 1 - i] for i in range(n))
    if n % 2 == 1:
        total -= mat[n // 2][n // 2]
    return total


if __name__ == "__main__":
    mat = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9],
    ]
    print("Diagonal sum:", diagonal_sum(mat))`,
        },
      },
      {
        id: 'mat-11',
        title: 'Print all anti-diagonals of a matrix.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Every element on the same anti-diagonal shares the same index sum r + c. Walk all starting points along the top row and then down the rightmost column, moving down-left (r + 1, c - 1).',
        sampleInput: 'mat = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]',
        sampleOutput: 'Anti-diagonals: [[1], [2, 4], [3, 5, 7], [6, 8], [9]]',
        timeComplexity: 'O(m * n)',
        spaceComplexity: 'O(m * n)',
        solutions: {
          cpp: `#include <iostream>
#include <utility>
#include <vector>
using namespace std;

vector<vector<int>> antiDiagonals(const vector<vector<int>>& mat) {
    int m = static_cast<int>(mat.size());
    int n = static_cast<int>(mat[0].size());
    vector<vector<int>> res;
    res.reserve(m + n - 1);

    for (int sum = 0; sum <= m + n - 2; ++sum) {
        vector<int> diag;
        int r = (sum < n) ? 0 : sum - (n - 1);
        int c = (sum < n) ? sum : n - 1;
        while (r < m && c >= 0) {
            diag.push_back(mat[r++][c--]);
        }
        res.push_back(move(diag));
    }
    return res;
}

int main() {
    vector<vector<int>> mat = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9}
    };
    vector<vector<int>> res = antiDiagonals(mat);
    cout << "Anti-diagonals:" << endl;
    for (const auto& diag : res) {
        for (int x : diag) cout << x << " ";
        cout << endl;
    }
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static List<List<Integer>> antiDiagonals(int[][] mat) {
        int m = mat.length, n = mat[0].length;
        List<List<Integer>> res = new ArrayList<>(m + n - 1);

        for (int sum = 0; sum <= m + n - 2; sum++) {
            List<Integer> diag = new ArrayList<>();
            int r = (sum < n) ? 0 : sum - (n - 1);
            int c = (sum < n) ? sum : n - 1;
            while (r < m && c >= 0) {
                diag.add(mat[r++][c--]);
            }
            res.add(diag);
        }
        return res;
    }

    public static void main(String[] args) {
        int[][] mat = {
            {1, 2, 3},
            {4, 5, 6},
            {7, 8, 9}
        };
        System.out.println("Anti-diagonals: " + antiDiagonals(mat));
    }
}`,
          python: `def anti_diagonals(mat):
    m, n = len(mat), len(mat[0])
    res = []
    for s in range(m + n - 1):
        r = 0 if s < n else s - (n - 1)
        c = s if s < n else n - 1
        diag = []
        while r < m and c >= 0:
            diag.append(mat[r][c])
            r += 1
            c -= 1
        res.append(diag)
    return res


if __name__ == "__main__":
    mat = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9],
    ]
    print("Anti-diagonals:", anti_diagonals(mat))`,
        },
      },
      {
        id: 'mat-12',
        title: 'Check if a matrix is a magic square.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Verify the matrix is square and compute the target sum from the first row. Check that every row, every column, and both main diagonals match that target sum.',
        sampleInput: 'mat = [[2, 7, 6], [9, 5, 1], [4, 3, 8]]',
        sampleOutput: 'Is magic square: true',
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

bool isMagicSquare(const vector<vector<int>>& mat) {
    int n = static_cast<int>(mat.size());
    if (n == 0) return false;
    for (const auto& row : mat) if (static_cast<int>(row.size()) != n) return false;

    int target = 0;
    for (int x : mat[0]) target += x;

    int d1 = 0, d2 = 0;
    for (int i = 0; i < n; ++i) {
        int rowSum = 0, colSum = 0;
        for (int j = 0; j < n; ++j) {
            rowSum += mat[i][j];
            colSum += mat[j][i];
        }
        if (rowSum != target || colSum != target) return false;
        d1 += mat[i][i];
        d2 += mat[i][n - 1 - i];
    }
    return d1 == target && d2 == target;
}

int main() {
    vector<vector<int>> mat = {
        {2, 7, 6},
        {9, 5, 1},
        {4, 3, 8}
    };
    cout << boolalpha << "Is magic square: " << isMagicSquare(mat) << endl;
    return 0;
}`,
          java: `public class Main {
    static boolean isMagicSquare(int[][] mat) {
        int n = mat.length;
        if (n == 0) return false;
        for (int[] row : mat) if (row.length != n) return false;

        int target = 0;
        for (int x : mat[0]) target += x;

        int d1 = 0, d2 = 0;
        for (int i = 0; i < n; i++) {
            int rowSum = 0, colSum = 0;
            for (int j = 0; j < n; j++) {
                rowSum += mat[i][j];
                colSum += mat[j][i];
            }
            if (rowSum != target || colSum != target) return false;
            d1 += mat[i][i];
            d2 += mat[i][n - 1 - i];
        }
        return d1 == target && d2 == target;
    }

    public static void main(String[] args) {
        int[][] mat = {
            {2, 7, 6},
            {9, 5, 1},
            {4, 3, 8}
        };
        System.out.println("Is magic square: " + isMagicSquare(mat));
    }
}`,
          python: `def is_magic_square(mat):
    n = len(mat)
    if n == 0 or any(len(row) != n for row in mat):
        return False

    target = sum(mat[0])
    for i in range(n):
        if sum(mat[i]) != target:
            return False
        if sum(mat[r][i] for r in range(n)) != target:
            return False

    d1 = sum(mat[i][i] for i in range(n))
    d2 = sum(mat[i][n - 1 - i] for i in range(n))
    return d1 == target and d2 == target


if __name__ == "__main__":
    mat = [
        [2, 7, 6],
        [9, 5, 1],
        [4, 3, 8],
    ]
    print("Is magic square:", is_magic_square(mat))`,
        },
      },
      {
        id: 'mat-13',
        title: 'Find the kth smallest element in a sorted matrix.',
        difficulty: 'Hard',
        kind: 'code',
        explanation:
          'Binary search the answer value between the top-left minimum and bottom-right maximum. For each candidate mid, count elements <= mid in O(n) by walking from the bottom-left corner upward.',
        sampleInput: 'mat = [[1, 5, 9], [10, 11, 13], [12, 13, 15]], k = 8',
        sampleOutput: '8th smallest element: 13',
        timeComplexity: 'O(n log(max - min))',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

int kthSmallest(const vector<vector<int>>& mat, int k) {
    int n = static_cast<int>(mat.size());
    int low = mat[0][0], high = mat[n - 1][n - 1];

    while (low < high) {
        int mid = low + (high - low) / 2;
        int count = 0, r = n - 1, c = 0;
        while (r >= 0 && c < n) {
            if (mat[r][c] <= mid) {
                count += r + 1;
                c++;
            } else {
                r--;
            }
        }
        if (count < k) low = mid + 1;
        else high = mid;
    }
    return low;
}

int main() {
    vector<vector<int>> mat = {
        {1, 5, 9},
        {10, 11, 13},
        {12, 13, 15}
    };
    int k = 8;
    cout << k << "th smallest element: " << kthSmallest(mat, k) << endl;
    return 0;
}`,
          java: `public class Main {
    static int kthSmallest(int[][] mat, int k) {
        int n = mat.length;
        int low = mat[0][0], high = mat[n - 1][n - 1];

        while (low < high) {
            int mid = low + (high - low) / 2;
            int count = 0, r = n - 1, c = 0;
            while (r >= 0 && c < n) {
                if (mat[r][c] <= mid) {
                    count += r + 1;
                    c++;
                } else {
                    r--;
                }
            }
            if (count < k) low = mid + 1;
            else high = mid;
        }
        return low;
    }

    public static void main(String[] args) {
        int[][] mat = {
            {1, 5, 9},
            {10, 11, 13},
            {12, 13, 15}
        };
        int k = 8;
        System.out.println(k + "th smallest element: " + kthSmallest(mat, k));
    }
}`,
          python: `def kth_smallest(mat, k):
    n = len(mat)
    low, high = mat[0][0], mat[n - 1][n - 1]

    while low < high:
        mid = (low + high) // 2
        count = 0
        r, c = n - 1, 0
        while r >= 0 and c < n:
            if mat[r][c] <= mid:
                count += r + 1
                c += 1
            else:
                r -= 1
        if count < k:
            low = mid + 1
        else:
            high = mid
    return low


if __name__ == "__main__":
    mat = [
        [1, 5, 9],
        [10, 11, 13],
        [12, 13, 15],
    ]
    k = 8
    print(f"{k}th smallest element:", kth_smallest(mat, k))`,
        },
      },
      {
        id: 'mat-14',
        title: 'Count the number of islands in a binary matrix (BFS/DFS).',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Scan every cell; whenever an unvisited land cell (1) is found, increment the island count and run BFS (or DFS) in 4 directions to sink/mark the entire connected component as visited.',
        sampleInput: 'grid = [[1, 1, 0, 0], [1, 0, 0, 1], [0, 0, 1, 1], [0, 0, 0, 0]]',
        sampleOutput: 'Number of islands: 2',
        timeComplexity: 'O(m * n)',
        spaceComplexity: 'O(m * n) worst-case queue',
        solutions: {
          cpp: `#include <iostream>
#include <queue>
#include <utility>
#include <vector>
using namespace std;

int numIslands(vector<vector<int>>& grid) {
    if (grid.empty() || grid[0].empty()) return 0;
    int m = static_cast<int>(grid.size());
    int n = static_cast<int>(grid[0].size());
    int count = 0;
    int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};

    for (int r = 0; r < m; ++r) {
        for (int c = 0; c < n; ++c) {
            if (grid[r][c] != 1) continue;
            count++;
            queue<pair<int, int>> q;
            q.push(make_pair(r, c));
            grid[r][c] = 0;
            while (!q.empty()) {
                pair<int, int> cur = q.front();
                q.pop();
                int cr = cur.first, cc = cur.second;
                for (int d = 0; d < 4; ++d) {
                    int nr = cr + dr[d], nc = cc + dc[d];
                    if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == 1) {
                        grid[nr][nc] = 0;
                        q.push(make_pair(nr, nc));
                    }
                }
            }
        }
    }
    return count;
}

int main() {
    vector<vector<int>> grid = {
        {1, 1, 0, 0},
        {1, 0, 0, 1},
        {0, 0, 1, 1},
        {0, 0, 0, 0}
    };
    cout << "Number of islands: " << numIslands(grid) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int numIslands(int[][] grid) {
        if (grid.length == 0 || grid[0].length == 0) return 0;
        int m = grid.length, n = grid[0].length, count = 0;
        int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};

        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                if (grid[r][c] != 1) continue;
                count++;
                Deque<int[]> q = new ArrayDeque<>();
                q.offer(new int[]{r, c});
                grid[r][c] = 0;
                while (!q.isEmpty()) {
                    int[] cur = q.poll();
                    for (int d = 0; d < 4; d++) {
                        int nr = cur[0] + dr[d], nc = cur[1] + dc[d];
                        if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == 1) {
                            grid[nr][nc] = 0;
                            q.offer(new int[]{nr, nc});
                        }
                    }
                }
            }
        }
        return count;
    }

    public static void main(String[] args) {
        int[][] grid = {
            {1, 1, 0, 0},
            {1, 0, 0, 1},
            {0, 0, 1, 1},
            {0, 0, 0, 0}
        };
        System.out.println("Number of islands: " + numIslands(grid));
    }
}`,
          python: `from collections import deque


def num_islands(grid):
    if not grid or not grid[0]:
        return 0
    m, n = len(grid), len(grid[0])
    count = 0

    for r in range(m):
        for c in range(n):
            if grid[r][c] != 1:
                continue
            count += 1
            q = deque([(r, c)])
            grid[r][c] = 0
            while q:
                cr, cc = q.popleft()
                for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    nr, nc = cr + dr, cc + dc
                    if 0 <= nr < m and 0 <= nc < n and grid[nr][nc] == 1:
                        grid[nr][nc] = 0
                        q.append((nr, nc))
    return count


if __name__ == "__main__":
    grid = [
        [1, 1, 0, 0],
        [1, 0, 0, 1],
        [0, 0, 1, 1],
        [0, 0, 0, 0],
    ]
    print("Number of islands:", num_islands(grid))`,
        },
      },
      {
        id: 'mat-15',
        title: 'Find the shortest path in a binary maze.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'In an unweighted binary grid (1 = passable, 0 = blocked), BFS explores cells in increasing distance order. The first time the destination cell is dequeued gives the shortest 4-directional path length.',
        sampleInput: 'maze = [[1, 1, 1, 0], [0, 0, 1, 0], [1, 1, 1, 1], [1, 0, 0, 1]], src = (0, 0), dst = (3, 3)',
        sampleOutput: 'Shortest path length: 6',
        timeComplexity: 'O(m * n)',
        spaceComplexity: 'O(m * n)',
        solutions: {
          cpp: `#include <iostream>
#include <queue>
#include <tuple>
#include <utility>
#include <vector>
using namespace std;

int shortestPathInMaze(
    const vector<vector<int>>& maze,
    pair<int, int> src,
    pair<int, int> dst
) {
    int m = static_cast<int>(maze.size());
    int n = static_cast<int>(maze[0].size());
    if (maze[src.first][src.second] == 0 || maze[dst.first][dst.second] == 0) {
        return -1;
    }

    vector<vector<bool>> visited(m, vector<bool>(n, false));
    queue<tuple<int, int, int>> q;
    q.push(make_tuple(src.first, src.second, 0));
    visited[src.first][src.second] = true;
    int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};

    while (!q.empty()) {
        tuple<int, int, int> cur = q.front();
        q.pop();
        int r = get<0>(cur), c = get<1>(cur), dist = get<2>(cur);
        if (r == dst.first && c == dst.second) return dist;
        for (int d = 0; d < 4; ++d) {
            int nr = r + dr[d], nc = c + dc[d];
            if (nr >= 0 && nr < m && nc >= 0 && nc < n &&
                maze[nr][nc] == 1 && !visited[nr][nc]) {
                visited[nr][nc] = true;
                q.push(make_tuple(nr, nc, dist + 1));
            }
        }
    }
    return -1;
}

int main() {
    vector<vector<int>> maze = {
        {1, 1, 1, 0},
        {0, 0, 1, 0},
        {1, 1, 1, 1},
        {1, 0, 0, 1}
    };
    pair<int, int> src = make_pair(0, 0);
    pair<int, int> dst = make_pair(3, 3);
    cout << "Shortest path length: " << shortestPathInMaze(maze, src, dst) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int shortestPathInMaze(int[][] maze, int[] src, int[] dst) {
        int m = maze.length, n = maze[0].length;
        if (maze[src[0]][src[1]] == 0 || maze[dst[0]][dst[1]] == 0) return -1;

        boolean[][] visited = new boolean[m][n];
        Deque<int[]> q = new ArrayDeque<>();
        q.offer(new int[]{src[0], src[1], 0});
        visited[src[0]][src[1]] = true;
        int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};

        while (!q.isEmpty()) {
            int[] cur = q.poll();
            int r = cur[0], c = cur[1], dist = cur[2];
            if (r == dst[0] && c == dst[1]) return dist;
            for (int d = 0; d < 4; d++) {
                int nr = r + dr[d], nc = c + dc[d];
                if (nr >= 0 && nr < m && nc >= 0 && nc < n &&
                    maze[nr][nc] == 1 && !visited[nr][nc]) {
                    visited[nr][nc] = true;
                    q.offer(new int[]{nr, nc, dist + 1});
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[][] maze = {
            {1, 1, 1, 0},
            {0, 0, 1, 0},
            {1, 1, 1, 1},
            {1, 0, 0, 1}
        };
        int[] src = {0, 0};
        int[] dst = {3, 3};
        System.out.println("Shortest path length: " + shortestPathInMaze(maze, src, dst));
    }
}`,
          python: `from collections import deque


def shortest_path_in_maze(maze, src, dst):
    m, n = len(maze), len(maze[0])
    if maze[src[0]][src[1]] == 0 or maze[dst[0]][dst[1]] == 0:
        return -1

    visited = [[False] * n for _ in range(m)]
    q = deque([(src[0], src[1], 0)])
    visited[src[0]][src[1]] = True

    while q:
        r, c, dist = q.popleft()
        if (r, c) == dst:
            return dist
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < m and 0 <= nc < n and maze[nr][nc] == 1 and not visited[nr][nc]:
                visited[nr][nc] = True
                q.append((nr, nc, dist + 1))
    return -1


if __name__ == "__main__":
    maze = [
        [1, 1, 1, 0],
        [0, 0, 1, 0],
        [1, 1, 1, 1],
        [1, 0, 0, 1],
    ]
    print("Shortest path length:", shortest_path_in_maze(maze, (0, 0), (3, 3)))`,
        },
      },
    ],
  },
  {
    id: 'linked-list',
    order: 14,
    title: 'Linked List Basics (Intro)',
    icon: '→',
    description: 'Nodes, reversal, cycle detection, merging, and intersections.',
    questions: [
      {
        id: 'll-1',
        title: 'What is a linked list? Types of linked lists?',
        difficulty: 'Easy',
        kind: 'concept',
        explanation:
          'A linked list is a linear data structure of nodes connected by pointers/references rather than contiguous memory. Common types are singly (next pointer), doubly (prev and next pointers), and circular (last node points back to head).',
        sampleInput: 'Singly: 1 -> 2 -> 3\nDoubly: 10 <-> 20\nCircular: 1 -> 2 -> 3 -> (back to 1)',
        sampleOutput: 'Singly: 1 2 3\nDoubly forward: 10 20\nDoubly backward: 20 10\nCircular (4 steps): 1 2 3 1',
        timeComplexity: 'O(1) insert at head, O(n) search',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

struct SinglyNode {
    int val;
    SinglyNode* next;
    SinglyNode(int x) : val(x), next(nullptr) {}
};

struct DoublyNode {
    int val;
    DoublyNode* prev;
    DoublyNode* next;
    DoublyNode(int x) : val(x), prev(nullptr), next(nullptr) {}
};

// Circular list: tail->next points back to head.
void makeCircular(SinglyNode* head, SinglyNode* tail) {
    if (tail) tail->next = head;
}

int main() {
    // Singly linked list: 1 -> 2 -> 3
    SinglyNode* s1 = new SinglyNode(1);
    SinglyNode* s2 = new SinglyNode(2);
    SinglyNode* s3 = new SinglyNode(3);
    s1->next = s2;
    s2->next = s3;
    cout << "Singly: ";
    for (SinglyNode* cur = s1; cur; cur = cur->next) cout << cur->val << " ";
    cout << endl;

    // Doubly linked list: 10 <-> 20
    DoublyNode* d1 = new DoublyNode(10);
    DoublyNode* d2 = new DoublyNode(20);
    d1->next = d2;
    d2->prev = d1;
    cout << "Doubly forward: " << d1->val << " " << d1->next->val << endl;
    cout << "Doubly backward: " << d2->val << " " << d2->prev->val << endl;

    // Circular linked list: 1 -> 2 -> 3 -> (back to 1)
    makeCircular(s1, s3);
    cout << "Circular (4 steps): ";
    SinglyNode* cur = s1;
    for (int i = 0; i < 4; ++i) {
        cout << cur->val << " ";
        cur = cur->next;
    }
    cout << endl;

    delete s1;
    delete s2;
    delete s3;
    delete d1;
    delete d2;
    return 0;
}`,
          java: `public class Main {
    static class SinglyNode {
        int val;
        SinglyNode next;
        SinglyNode(int val) { this.val = val; }
    }

    static class DoublyNode {
        int val;
        DoublyNode prev, next;
        DoublyNode(int val) { this.val = val; }
    }

    // Circular list: tail.next = head;
    static void makeCircular(SinglyNode head, SinglyNode tail) {
        if (tail != null) tail.next = head;
    }

    public static void main(String[] args) {
        // Singly linked list: 1 -> 2 -> 3
        SinglyNode s1 = new SinglyNode(1);
        SinglyNode s2 = new SinglyNode(2);
        SinglyNode s3 = new SinglyNode(3);
        s1.next = s2;
        s2.next = s3;
        System.out.print("Singly: ");
        for (SinglyNode cur = s1; cur != null; cur = cur.next) {
            System.out.print(cur.val + " ");
        }
        System.out.println();

        // Doubly linked list: 10 <-> 20
        DoublyNode d1 = new DoublyNode(10);
        DoublyNode d2 = new DoublyNode(20);
        d1.next = d2;
        d2.prev = d1;
        System.out.println("Doubly forward: " + d1.val + " " + d1.next.val);
        System.out.println("Doubly backward: " + d2.val + " " + d2.prev.val);

        // Circular linked list: 1 -> 2 -> 3 -> (back to 1)
        makeCircular(s1, s3);
        System.out.print("Circular (4 steps): ");
        SinglyNode cur = s1;
        for (int i = 0; i < 4; i++) {
            System.out.print(cur.val + " ");
            cur = cur.next;
        }
        System.out.println();
    }
}`,
          python: `class SinglyNode:
    def __init__(self, val: int, next=None):
        self.val = val
        self.next = next


class DoublyNode:
    def __init__(self, val: int, prev=None, next=None):
        self.val = val
        self.prev = prev
        self.next = next


def make_circular(head, tail):
    # Circular list: tail.next = head
    if tail:
        tail.next = head


if __name__ == "__main__":
    # Singly linked list: 1 -> 2 -> 3
    s1, s2, s3 = SinglyNode(1), SinglyNode(2), SinglyNode(3)
    s1.next, s2.next = s2, s3
    cur, vals = s1, []
    while cur:
        vals.append(cur.val)
        cur = cur.next
    print("Singly:", vals)

    # Doubly linked list: 10 <-> 20
    d1, d2 = DoublyNode(10), DoublyNode(20)
    d1.next, d2.prev = d2, d1
    print("Doubly forward:", d1.val, d1.next.val)
    print("Doubly backward:", d2.val, d2.prev.val)

    # Circular linked list: 1 -> 2 -> 3 -> (back to 1)
    make_circular(s1, s3)
    cur, circ = s1, []
    for _ in range(4):
        circ.append(cur.val)
        cur = cur.next
    print("Circular (4 steps):", circ)`,
        },
      },
      {
        id: 'll-2',
        title: 'Implement a singly linked list (insert, delete, traverse).',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Maintain a head pointer; insert at head in O(1) or tail in O(n). To delete a value, track the previous node so you can bypass the target node cleanly.',
        sampleInput: 'insertHead(2), insertHead(1), insertTail(3), insertTail(4), delete(3)',
        sampleOutput: 'List: [1, 2, 4]',
        timeComplexity: 'O(1) head insert, O(n) tail/delete/traverse',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

struct Node {
    int val;
    Node* next;
    Node(int v, Node* n = nullptr) : val(v), next(n) {}
};

class SinglyLinkedList {
    Node* head = nullptr;
public:
    ~SinglyLinkedList() {
        while (head) {
            Node* del = head;
            head = head->next;
            delete del;
        }
    }

    void insertHead(int val) { head = new Node(val, head); }

    void insertTail(int val) {
        Node* node = new Node(val);
        if (!head) { head = node; return; }
        Node* curr = head;
        while (curr->next) curr = curr->next;
        curr->next = node;
    }

    void remove(int val) {
        Node dummy(0, head), *prev = &dummy;
        while (prev->next && prev->next->val != val) prev = prev->next;
        if (prev->next) {
            Node* del = prev->next;
            prev->next = del->next;
            delete del;
        }
        head = dummy.next;
    }

    vector<int> traverse() const {
        vector<int> res;
        for (Node* c = head; c; c = c->next) res.push_back(c->val);
        return res;
    }
};

int main() {
    SinglyLinkedList list;
    list.insertHead(2);
    list.insertHead(1);
    list.insertTail(3);
    list.insertTail(4);
    list.remove(3);

    cout << "List: ";
    for (int x : list.traverse()) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static class SinglyLinkedList {
        static class Node {
            int val;
            Node next;
            Node(int val, Node next) { this.val = val; this.next = next; }
        }

        private Node head;

        public void insertHead(int val) { head = new Node(val, head); }

        public void insertTail(int val) {
            Node node = new Node(val, null);
            if (head == null) { head = node; return; }
            Node curr = head;
            while (curr.next != null) curr = curr.next;
            curr.next = node;
        }

        public void delete(int val) {
            Node dummy = new Node(0, head), prev = dummy;
            while (prev.next != null && prev.next.val != val) prev = prev.next;
            if (prev.next != null) prev.next = prev.next.next;
            head = dummy.next;
        }

        public List<Integer> traverse() {
            List<Integer> res = new ArrayList<>();
            for (Node c = head; c != null; c = c.next) res.add(c.val);
            return res;
        }
    }

    public static void main(String[] args) {
        SinglyLinkedList list = new SinglyLinkedList();
        list.insertHead(2);
        list.insertHead(1);
        list.insertTail(3);
        list.insertTail(4);
        list.delete(3);
        System.out.println("List: " + list.traverse());
    }
}`,
          python: `class Node:
    def __init__(self, val: int, next=None):
        self.val = val
        self.next = next


class SinglyLinkedList:
    def __init__(self):
        self.head = None

    def insert_head(self, val: int) -> None:
        self.head = Node(val, self.head)

    def insert_tail(self, val: int) -> None:
        node = Node(val)
        if not self.head:
            self.head = node
            return
        curr = self.head
        while curr.next:
            curr = curr.next
        curr.next = node

    def delete(self, val: int) -> None:
        dummy = Node(0, self.head)
        prev = dummy
        while prev.next and prev.next.val != val:
            prev = prev.next
        if prev.next:
            prev.next = prev.next.next
        self.head = dummy.next

    def traverse(self) -> list[int]:
        res, curr = [], self.head
        while curr:
            res.append(curr.val)
            curr = curr.next
        return res


if __name__ == "__main__":
    ll = SinglyLinkedList()
    ll.insert_head(2)
    ll.insert_head(1)
    ll.insert_tail(3)
    ll.insert_tail(4)
    ll.delete(3)
    print("List:", ll.traverse())`,
        },
      },
      {
        id: 'll-3',
        title: 'Reverse a linked list.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Iteratively flip each node’s next pointer to point to the previous node while saving the original next node first. When curr becomes null, prev is the new head.',
        sampleInput: 'head = [1, 2, 3, 4, 5]',
        sampleOutput: 'Reversed: [5, 4, 3, 2, 1]',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int v, ListNode* n = nullptr) : val(v), next(n) {}
};

ListNode* reverseList(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* curr = head;
    while (curr) {
        ListNode* next = curr->next;
        curr->next = prev;
        prev = curr;
        curr = next;
    }
    return prev;
}

ListNode* buildList(const vector<int>& vals) {
    ListNode dummy(0);
    ListNode* tail = &dummy;
    for (int v : vals) {
        tail->next = new ListNode(v);
        tail = tail->next;
    }
    return dummy.next;
}

void printList(ListNode* head) {
    for (ListNode* c = head; c; c = c->next) cout << c->val << " ";
    cout << endl;
}

void freeList(ListNode* head) {
    while (head) {
        ListNode* del = head;
        head = head->next;
        delete del;
    }
}

int main() {
    ListNode* head = buildList({1, 2, 3, 4, 5});
    head = reverseList(head);
    cout << "Reversed: ";
    printList(head);
    freeList(head);
    return 0;
}`,
          java: `public class Main {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val) { this.val = val; }
    }

    static ListNode reverseList(ListNode head) {
        ListNode prev = null, curr = head;
        while (curr != null) {
            ListNode next = curr.next;
            curr.next = prev;
            prev = curr;
            curr = next;
        }
        return prev;
    }

    static ListNode buildList(int[] vals) {
        ListNode dummy = new ListNode(0), tail = dummy;
        for (int v : vals) {
            tail.next = new ListNode(v);
            tail = tail.next;
        }
        return dummy.next;
    }

    static void printList(ListNode head) {
        for (ListNode c = head; c != null; c = c.next) System.out.print(c.val + " ");
        System.out.println();
    }

    public static void main(String[] args) {
        ListNode head = buildList(new int[]{1, 2, 3, 4, 5});
        head = reverseList(head);
        System.out.print("Reversed: ");
        printList(head);
    }
}`,
          python: `class ListNode:
    def __init__(self, val: int, next=None):
        self.val = val
        self.next = next


def reverse_list(head):
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev


def build_list(vals):
    dummy = tail = ListNode(0)
    for v in vals:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next


def to_list(head):
    res, curr = [], head
    while curr:
        res.append(curr.val)
        curr = curr.next
    return res


if __name__ == "__main__":
    head = build_list([1, 2, 3, 4, 5])
    head = reverse_list(head)
    print("Reversed:", to_list(head))`,
        },
      },
      {
        id: 'll-4',
        title: 'Find the middle of a linked list.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Use slow and fast pointers: slow moves 1 step and fast moves 2 steps per iteration. When fast reaches the end, slow points to the middle node (the second middle for even lengths).',
        sampleInput: 'odd = [1, 2, 3, 4, 5]\neven = [1, 2, 3, 4, 5, 6]',
        sampleOutput: 'Middle of odd list: 3\nMiddle of even list: 4',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int v, ListNode* n = nullptr) : val(v), next(n) {}
};

ListNode* middleNode(ListNode* head) {
    ListNode* slow = head;
    ListNode* fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
    }
    return slow;
}

ListNode* buildList(const vector<int>& vals) {
    ListNode dummy(0);
    ListNode* tail = &dummy;
    for (int v : vals) {
        tail->next = new ListNode(v);
        tail = tail->next;
    }
    return dummy.next;
}

void freeList(ListNode* head) {
    while (head) {
        ListNode* del = head;
        head = head->next;
        delete del;
    }
}

int main() {
    ListNode* odd = buildList({1, 2, 3, 4, 5});
    ListNode* even = buildList({1, 2, 3, 4, 5, 6});
    cout << "Middle of odd list: " << middleNode(odd)->val << endl;
    cout << "Middle of even list: " << middleNode(even)->val << endl;
    freeList(odd);
    freeList(even);
    return 0;
}`,
          java: `public class Main {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val) { this.val = val; }
    }

    static ListNode middleNode(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        return slow;
    }

    static ListNode buildList(int[] vals) {
        ListNode dummy = new ListNode(0), tail = dummy;
        for (int v : vals) {
            tail.next = new ListNode(v);
            tail = tail.next;
        }
        return dummy.next;
    }

    public static void main(String[] args) {
        ListNode odd = buildList(new int[]{1, 2, 3, 4, 5});
        ListNode even = buildList(new int[]{1, 2, 3, 4, 5, 6});
        System.out.println("Middle of odd list: " + middleNode(odd).val);
        System.out.println("Middle of even list: " + middleNode(even).val);
    }
}`,
          python: `class ListNode:
    def __init__(self, val: int, next=None):
        self.val = val
        self.next = next


def middle_node(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow


def build_list(vals):
    dummy = tail = ListNode(0)
    for v in vals:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next


if __name__ == "__main__":
    odd = build_list([1, 2, 3, 4, 5])
    even = build_list([1, 2, 3, 4, 5, 6])
    print("Middle of odd list:", middle_node(odd).val)
    print("Middle of even list:", middle_node(even).val)`,
        },
      },
      {
        id: 'll-5',
        title: 'Detect a cycle in a linked list.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Floyd’s tortoise-and-hare algorithm advances slow by 1 step and fast by 2 steps. If a cycle exists, fast eventually laps slow and they meet; otherwise fast hits null.',
        sampleInput: 'nodes = 1 -> 2 -> 3 -> 4 (first acyclic, then 4.next = 2)',
        sampleOutput: 'Has cycle (acyclic): false\nHas cycle (cyclic): true',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int v, ListNode* n = nullptr) : val(v), next(n) {}
};

bool hasCycle(ListNode* head) {
    ListNode* slow = head;
    ListNode* fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return true;
    }
    return false;
}

int main() {
    ListNode* n1 = new ListNode(1);
    ListNode* n2 = new ListNode(2);
    ListNode* n3 = new ListNode(3);
    ListNode* n4 = new ListNode(4);
    n1->next = n2;
    n2->next = n3;
    n3->next = n4;

    cout << boolalpha;
    cout << "Has cycle (acyclic): " << hasCycle(n1) << endl;

    n4->next = n2; // create cycle
    cout << "Has cycle (cyclic): " << hasCycle(n1) << endl;

    delete n1;
    delete n2;
    delete n3;
    delete n4;
    return 0;
}`,
          java: `public class Main {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val) { this.val = val; }
    }

    static boolean hasCycle(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) return true;
        }
        return false;
    }

    public static void main(String[] args) {
        ListNode n1 = new ListNode(1);
        ListNode n2 = new ListNode(2);
        ListNode n3 = new ListNode(3);
        ListNode n4 = new ListNode(4);
        n1.next = n2;
        n2.next = n3;
        n3.next = n4;

        System.out.println("Has cycle (acyclic): " + hasCycle(n1));

        n4.next = n2; // create cycle
        System.out.println("Has cycle (cyclic): " + hasCycle(n1));
    }
}`,
          python: `class ListNode:
    def __init__(self, val: int, next=None):
        self.val = val
        self.next = next


def has_cycle(head) -> bool:
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False


if __name__ == "__main__":
    n1, n2, n3, n4 = ListNode(1), ListNode(2), ListNode(3), ListNode(4)
    n1.next, n2.next, n3.next = n2, n3, n4
    print("Has cycle (acyclic):", has_cycle(n1))

    n4.next = n2  # create cycle
    print("Has cycle (cyclic):", has_cycle(n1))`,
        },
      },
      {
        id: 'll-6',
        title: 'Find the nth node from the end.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Advance a fast pointer n steps ahead of slow, then move both together until fast reaches null. The gap of n ensures slow lands directly on the nth node from the end in one pass.',
        sampleInput: 'head = [10, 20, 30, 40, 50], n = 2',
        sampleOutput: '2nd node from end: 40',
        timeComplexity: 'O(L)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int v, ListNode* n = nullptr) : val(v), next(n) {}
};

ListNode* nthFromEnd(ListNode* head, int n) {
    ListNode* fast = head;
    ListNode* slow = head;
    for (int i = 0; i < n; ++i) {
        if (!fast) return nullptr;
        fast = fast->next;
    }
    while (fast) {
        slow = slow->next;
        fast = fast->next;
    }
    return slow;
}

ListNode* buildList(const vector<int>& vals) {
    ListNode dummy(0);
    ListNode* tail = &dummy;
    for (int v : vals) {
        tail->next = new ListNode(v);
        tail = tail->next;
    }
    return dummy.next;
}

void freeList(ListNode* head) {
    while (head) {
        ListNode* del = head;
        head = head->next;
        delete del;
    }
}

int main() {
    ListNode* head = buildList({10, 20, 30, 40, 50});
    int n = 2;
    ListNode* res = nthFromEnd(head, n);
    cout << n << "nd node from end: " << (res ? to_string(res->val) : "null") << endl;
    freeList(head);
    return 0;
}`,
          java: `public class Main {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val) { this.val = val; }
    }

    static ListNode nthFromEnd(ListNode head, int n) {
        ListNode fast = head, slow = head;
        for (int i = 0; i < n; i++) {
            if (fast == null) return null;
            fast = fast.next;
        }
        while (fast != null) {
            slow = slow.next;
            fast = fast.next;
        }
        return slow;
    }

    static ListNode buildList(int[] vals) {
        ListNode dummy = new ListNode(0), tail = dummy;
        for (int v : vals) {
            tail.next = new ListNode(v);
            tail = tail.next;
        }
        return dummy.next;
    }

    public static void main(String[] args) {
        ListNode head = buildList(new int[]{10, 20, 30, 40, 50});
        int n = 2;
        ListNode res = nthFromEnd(head, n);
        System.out.println(n + "nd node from end: " + (res != null ? res.val : "null"));
    }
}`,
          python: `class ListNode:
    def __init__(self, val: int, next=None):
        self.val = val
        self.next = next


def nth_from_end(head, n: int):
    fast = slow = head
    for _ in range(n):
        if not fast:
            return None
        fast = fast.next
    while fast:
        slow = slow.next
        fast = fast.next
    return slow


def build_list(vals):
    dummy = tail = ListNode(0)
    for v in vals:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next


if __name__ == "__main__":
    head = build_list([10, 20, 30, 40, 50])
    n = 2
    res = nth_from_end(head, n)
    print(f"{n}nd node from end:", res.val if res else None)`,
        },
      },
      {
        id: 'll-7',
        title: 'Merge two sorted linked lists.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Use a dummy head and repeatedly attach the smaller current node from the two lists. Once one list is exhausted, link the remainder of the other list directly.',
        sampleInput: 'l1 = [1, 3, 5], l2 = [2, 4, 6]',
        sampleOutput: 'Merged: [1, 2, 3, 4, 5, 6]',
        timeComplexity: 'O(n + m)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int v, ListNode* n = nullptr) : val(v), next(n) {}
};

ListNode* mergeTwoLists(ListNode* l1, ListNode* l2) {
    ListNode dummy(0);
    ListNode* tail = &dummy;
    while (l1 && l2) {
        if (l1->val <= l2->val) {
            tail->next = l1;
            l1 = l1->next;
        } else {
            tail->next = l2;
            l2 = l2->next;
        }
        tail = tail->next;
    }
    tail->next = l1 ? l1 : l2;
    return dummy.next;
}

ListNode* buildList(const vector<int>& vals) {
    ListNode dummy(0);
    ListNode* tail = &dummy;
    for (int v : vals) {
        tail->next = new ListNode(v);
        tail = tail->next;
    }
    return dummy.next;
}

void printList(ListNode* head) {
    for (ListNode* c = head; c; c = c->next) cout << c->val << " ";
    cout << endl;
}

void freeList(ListNode* head) {
    while (head) {
        ListNode* del = head;
        head = head->next;
        delete del;
    }
}

int main() {
    ListNode* l1 = buildList({1, 3, 5});
    ListNode* l2 = buildList({2, 4, 6});
    ListNode* merged = mergeTwoLists(l1, l2);
    cout << "Merged: ";
    printList(merged);
    freeList(merged);
    return 0;
}`,
          java: `public class Main {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val) { this.val = val; }
    }

    static ListNode mergeTwoLists(ListNode l1, ListNode l2) {
        ListNode dummy = new ListNode(0), tail = dummy;
        while (l1 != null && l2 != null) {
            if (l1.val <= l2.val) {
                tail.next = l1;
                l1 = l1.next;
            } else {
                tail.next = l2;
                l2 = l2.next;
            }
            tail = tail.next;
        }
        tail.next = (l1 != null) ? l1 : l2;
        return dummy.next;
    }

    static ListNode buildList(int[] vals) {
        ListNode dummy = new ListNode(0), tail = dummy;
        for (int v : vals) {
            tail.next = new ListNode(v);
            tail = tail.next;
        }
        return dummy.next;
    }

    static void printList(ListNode head) {
        for (ListNode c = head; c != null; c = c.next) System.out.print(c.val + " ");
        System.out.println();
    }

    public static void main(String[] args) {
        ListNode l1 = buildList(new int[]{1, 3, 5});
        ListNode l2 = buildList(new int[]{2, 4, 6});
        ListNode merged = mergeTwoLists(l1, l2);
        System.out.print("Merged: ");
        printList(merged);
    }
}`,
          python: `class ListNode:
    def __init__(self, val: int, next=None):
        self.val = val
        self.next = next


def merge_two_lists(l1, l2):
    dummy = tail = ListNode(0)
    while l1 and l2:
        if l1.val <= l2.val:
            tail.next = l1
            l1 = l1.next
        else:
            tail.next = l2
            l2 = l2.next
        tail = tail.next
    tail.next = l1 or l2
    return dummy.next


def build_list(vals):
    dummy = tail = ListNode(0)
    for v in vals:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next


def to_list(head):
    res, curr = [], head
    while curr:
        res.append(curr.val)
        curr = curr.next
    return res


if __name__ == "__main__":
    l1 = build_list([1, 3, 5])
    l2 = build_list([2, 4, 6])
    print("Merged:", to_list(merge_two_lists(l1, l2)))`,
        },
      },
      {
        id: 'll-8',
        title: 'Remove duplicates from a sorted linked list.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Because the list is sorted, duplicates are adjacent. Walk through the list and whenever curr.val equals curr.next.val, skip curr.next; otherwise advance curr.',
        sampleInput: 'head = [1, 1, 2, 3, 3, 4]',
        sampleOutput: 'Deduplicated: [1, 2, 3, 4]',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int v, ListNode* n = nullptr) : val(v), next(n) {}
};

ListNode* deleteDuplicates(ListNode* head) {
    ListNode* curr = head;
    while (curr && curr->next) {
        if (curr->val == curr->next->val) {
            ListNode* dup = curr->next;
            curr->next = dup->next;
            delete dup;
        } else {
            curr = curr->next;
        }
    }
    return head;
}

ListNode* buildList(const vector<int>& vals) {
    ListNode dummy(0);
    ListNode* tail = &dummy;
    for (int v : vals) {
        tail->next = new ListNode(v);
        tail = tail->next;
    }
    return dummy.next;
}

void printList(ListNode* head) {
    for (ListNode* c = head; c; c = c->next) cout << c->val << " ";
    cout << endl;
}

void freeList(ListNode* head) {
    while (head) {
        ListNode* del = head;
        head = head->next;
        delete del;
    }
}

int main() {
    ListNode* head = buildList({1, 1, 2, 3, 3, 4});
    head = deleteDuplicates(head);
    cout << "Deduplicated: ";
    printList(head);
    freeList(head);
    return 0;
}`,
          java: `public class Main {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val) { this.val = val; }
    }

    static ListNode deleteDuplicates(ListNode head) {
        ListNode curr = head;
        while (curr != null && curr.next != null) {
            if (curr.val == curr.next.val) {
                curr.next = curr.next.next;
            } else {
                curr = curr.next;
            }
        }
        return head;
    }

    static ListNode buildList(int[] vals) {
        ListNode dummy = new ListNode(0), tail = dummy;
        for (int v : vals) {
            tail.next = new ListNode(v);
            tail = tail.next;
        }
        return dummy.next;
    }

    static void printList(ListNode head) {
        for (ListNode c = head; c != null; c = c.next) System.out.print(c.val + " ");
        System.out.println();
    }

    public static void main(String[] args) {
        ListNode head = buildList(new int[]{1, 1, 2, 3, 3, 4});
        head = deleteDuplicates(head);
        System.out.print("Deduplicated: ");
        printList(head);
    }
}`,
          python: `class ListNode:
    def __init__(self, val: int, next=None):
        self.val = val
        self.next = next


def delete_duplicates(head):
    curr = head
    while curr and curr.next:
        if curr.val == curr.next.val:
            curr.next = curr.next.next
        else:
            curr = curr.next
    return head


def build_list(vals):
    dummy = tail = ListNode(0)
    for v in vals:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next


def to_list(head):
    res, curr = [], head
    while curr:
        res.append(curr.val)
        curr = curr.next
    return res


if __name__ == "__main__":
    head = build_list([1, 1, 2, 3, 3, 4])
    print("Deduplicated:", to_list(delete_duplicates(head)))`,
        },
      },
      {
        id: 'll-9',
        title: 'Check if a linked list is a palindrome.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Find the middle using slow/fast pointers, reverse the second half in place, and compare both halves node by node.',
        sampleInput: 'a = [1, 2, 3, 2, 1]\nb = [1, 2, 3, 4]',
        sampleOutput: '[1,2,3,2,1] is palindrome: true\n[1,2,3,4] is palindrome: false',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int v, ListNode* n = nullptr) : val(v), next(n) {}
};

ListNode* reverseHalf(ListNode* node) {
    ListNode* prev = nullptr;
    while (node) {
        ListNode* next = node->next;
        node->next = prev;
        prev = node;
        node = next;
    }
    return prev;
}

bool isPalindrome(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
    }
    ListNode* secondHalf = reverseHalf(slow);
    ListNode *p1 = head, *p2 = secondHalf;
    bool result = true;
    while (p2) {
        if (p1->val != p2->val) {
            result = false;
            break;
        }
        p1 = p1->next;
        p2 = p2->next;
    }
    reverseHalf(secondHalf); // restore original list
    return result;
}

ListNode* buildList(const vector<int>& vals) {
    ListNode dummy(0);
    ListNode* tail = &dummy;
    for (int v : vals) {
        tail->next = new ListNode(v);
        tail = tail->next;
    }
    return dummy.next;
}

void freeList(ListNode* head) {
    while (head) {
        ListNode* del = head;
        head = head->next;
        delete del;
    }
}

int main() {
    ListNode* a = buildList({1, 2, 3, 2, 1});
    ListNode* b = buildList({1, 2, 3, 4});
    cout << boolalpha;
    cout << "[1,2,3,2,1] is palindrome: " << isPalindrome(a) << endl;
    cout << "[1,2,3,4] is palindrome: " << isPalindrome(b) << endl;
    freeList(a);
    freeList(b);
    return 0;
}`,
          java: `public class Main {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val) { this.val = val; }
    }

    static ListNode reverseHalf(ListNode node) {
        ListNode prev = null;
        while (node != null) {
            ListNode next = node.next;
            node.next = prev;
            prev = node;
            node = next;
        }
        return prev;
    }

    static boolean isPalindrome(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        ListNode secondHalf = reverseHalf(slow);
        ListNode p1 = head, p2 = secondHalf;
        boolean result = true;
        while (p2 != null) {
            if (p1.val != p2.val) {
                result = false;
                break;
            }
            p1 = p1.next;
            p2 = p2.next;
        }
        reverseHalf(secondHalf); // restore original list
        return result;
    }

    static ListNode buildList(int[] vals) {
        ListNode dummy = new ListNode(0), tail = dummy;
        for (int v : vals) {
            tail.next = new ListNode(v);
            tail = tail.next;
        }
        return dummy.next;
    }

    public static void main(String[] args) {
        ListNode a = buildList(new int[]{1, 2, 3, 2, 1});
        ListNode b = buildList(new int[]{1, 2, 3, 4});
        System.out.println("[1,2,3,2,1] is palindrome: " + isPalindrome(a));
        System.out.println("[1,2,3,4] is palindrome: " + isPalindrome(b));
    }
}`,
          python: `class ListNode:
    def __init__(self, val: int, next=None):
        self.val = val
        self.next = next


def reverse_half(node):
    prev = None
    while node:
        nxt = node.next
        node.next = prev
        prev = node
        node = nxt
    return prev


def is_palindrome(head) -> bool:
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    second_half = reverse_half(slow)
    p1, p2 = head, second_half
    result = True
    while p2:
        if p1.val != p2.val:
            result = False
            break
        p1 = p1.next
        p2 = p2.next
    reverse_half(second_half)  # restore original list
    return result


def build_list(vals):
    dummy = tail = ListNode(0)
    for v in vals:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next


if __name__ == "__main__":
    a = build_list([1, 2, 3, 2, 1])
    b = build_list([1, 2, 3, 4])
    print("[1,2,3,2,1] is palindrome:", is_palindrome(a))
    print("[1,2,3,4] is palindrome:", is_palindrome(b))`,
        },
      },
      {
        id: 'll-10',
        title: 'Find the intersection point of two linked lists.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Advance pointer a along list A then switch to headB, and pointer b along list B then switch to headA. Both travel lenA + lenB steps, so they align at the intersection node or both reach null together.',
        sampleInput: 'A = 3 -> 7 -> 8 -> 10, B = 99 -> 1 -> 8 -> 10 (shared tail: 8 -> 10)',
        sampleOutput: 'Intersection node value: 8',
        timeComplexity: 'O(n + m)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int v, ListNode* n = nullptr) : val(v), next(n) {}
};

ListNode* getIntersectionNode(ListNode* headA, ListNode* headB) {
    ListNode* a = headA;
    ListNode* b = headB;
    while (a != b) {
        a = a ? a->next : headB;
        b = b ? b->next : headA;
    }
    return a;
}

int main() {
    ListNode* shared1 = new ListNode(8);
    ListNode* shared2 = new ListNode(10);
    shared1->next = shared2;

    ListNode* a1 = new ListNode(3);
    ListNode* a2 = new ListNode(7);
    a1->next = a2;
    a2->next = shared1;

    ListNode* b1 = new ListNode(99);
    ListNode* b2 = new ListNode(1);
    b1->next = b2;
    b2->next = shared1;

    ListNode* inter = getIntersectionNode(a1, b1);
    if (inter) cout << "Intersection node value: " << inter->val << endl;
    else cout << "No intersection" << endl;

    delete a1;
    delete a2;
    delete b1;
    delete b2;
    delete shared1;
    delete shared2;
    return 0;
}`,
          java: `public class Main {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val) { this.val = val; }
    }

    static ListNode getIntersectionNode(ListNode headA, ListNode headB) {
        ListNode a = headA, b = headB;
        while (a != b) {
            a = (a != null) ? a.next : headB;
            b = (b != null) ? b.next : headA;
        }
        return a;
    }

    public static void main(String[] args) {
        ListNode shared1 = new ListNode(8);
        ListNode shared2 = new ListNode(10);
        shared1.next = shared2;

        ListNode a1 = new ListNode(3);
        ListNode a2 = new ListNode(7);
        a1.next = a2;
        a2.next = shared1;

        ListNode b1 = new ListNode(99);
        ListNode b2 = new ListNode(1);
        b1.next = b2;
        b2.next = shared1;

        ListNode inter = getIntersectionNode(a1, b1);
        System.out.println(inter != null
            ? "Intersection node value: " + inter.val
            : "No intersection");
    }
}`,
          python: `class ListNode:
    def __init__(self, val: int, next=None):
        self.val = val
        self.next = next


def get_intersection_node(head_a, head_b):
    a, b = head_a, head_b
    while a is not b:
        a = a.next if a else head_b
        b = b.next if b else head_a
    return a


if __name__ == "__main__":
    shared1 = ListNode(8, ListNode(10))
    head_a = ListNode(3, ListNode(7, shared1))
    head_b = ListNode(99, ListNode(1, shared1))

    inter = get_intersection_node(head_a, head_b)
    if inter:
        print("Intersection node value:", inter.val)
    else:
        print("No intersection")`,
        },
      },
    ],
  },
];
