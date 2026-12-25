# def decorator(func):
#     def wrapper():
#         print("Starting")
#         func()
#         print("Finished")
#     return wrapper

# def hello():
#     print("Hello!")

# hello = decorator(hello)
# hello()




def frame(func):
    def wrapper():
        print("=====")
        func()
        print("=====")
    return wrapper

def hello():
    print("Hello!")

hello = frame(hello)
hello()
